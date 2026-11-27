const express = require('express');
const { Pool } = require('pg');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');

const JWT_SECRET = process.env.JWT_SECRET;
const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const BOT_USERNAME = (process.env.TELEGRAM_BOT_USERNAME || '').replace(/^@/, '');
if (!JWT_SECRET) { console.error('JWT_SECRET yo\'q'); process.exit(1); }
if (!BOT_TOKEN || !BOT_USERNAME) { console.error('TELEGRAM_BOT_TOKEN va TELEGRAM_BOT_USERNAME kerak'); process.exit(1); }

const app = express();
app.set('trust proxy', 1);
app.use(express.json({ limit: '32kb' }));
const pool = new Pool({
  host: process.env.POSTGRES_HOST || 'db',
  user: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  database: process.env.POSTGRES_DB,
});
const pending = new Map();
const registrationLimits = new Map();
const registrationLocks = new Set();
const makeToken = (user) => jwt.sign({ id: user.id, telegramId: user.telegram_id }, JWT_SECRET, { expiresIn: '7d' });

function auth(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    if (!header.startsWith('Bearer ')) throw new Error('Missing token');
    req.user = jwt.verify(header.slice(7), JWT_SECRET);
    next();
  } catch { res.status(401).json({ error: 'Tizimga qayta kiring' }); }
}

async function telegram(method, payload) {
  const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/${method}`, {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload),
  });
  const data = await response.json();
  if (!response.ok || !data.ok) throw new Error(data.description || 'Telegram API xatosi');
  return data.result;
}

function validTelegramLogin(data) {
  if (!data || typeof data !== 'object' || !/^\d+$/.test(String(data.id || '')) || !data.hash) return false;
  const authDate = Number(data.auth_date);
  if (!Number.isFinite(authDate) || Math.abs(Date.now() / 1000 - authDate) > 300) return false;
  const checkString = Object.keys(data).filter((key) => key !== 'hash').sort()
    .map((key) => `${key}=${data[key]}`).join('\n');
  const secret = crypto.createHash('sha256').update(BOT_TOKEN).digest();
  const expected = crypto.createHmac('sha256', secret).update(checkString).digest();
  let actual;
  try { actual = Buffer.from(data.hash, 'hex'); } catch { return false; }
  return actual.length === expected.length && crypto.timingSafeEqual(actual, expected);
}

app.get('/api/health', async (req, res) => {
  try { await pool.query('select 1'); res.json({ ok: true }); }
  catch (error) { console.error(error); res.status(503).json({ ok: false }); }
});

app.get('/api/auth/telegram/config', (req, res) => res.json({ botUsername: BOT_USERNAME }));

app.post('/api/auth/telegram/start', async (req, res) => {
  const now = Date.now();
  for (const [ip, limit] of registrationLimits) if (limit.resetAt <= now) registrationLimits.delete(ip);
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const limit = registrationLimits.get(ip) || { count: 0, resetAt: now + 10 * 60 * 1000 };
  if (limit.count >= 10) return res.status(429).json({ error: 'Juda ko‘p so‘rov. Birozdan keyin qayta urinib ko‘ring.' });
  limit.count += 1;
  registrationLimits.set(ip, limit);
  for (const [nonce, request] of pending) if (request.expiresAt <= now) pending.delete(nonce);
  const nonce = crypto.randomBytes(24).toString('hex');
  const expiresAt = Date.now() + 10 * 60 * 1000;
  pending.set(nonce, { expiresAt });
  const link = `https://t.me/${BOT_USERNAME}?start=${nonce}`;
  res.json({ nonce, link, expiresAt });
});

// Set this URL as the Telegram bot webhook. The secret is checked before accepting updates.
app.post('/api/telegram/webhook', async (req, res) => {
  if (!process.env.TELEGRAM_WEBHOOK_SECRET || req.get('x-telegram-bot-api-secret-token') !== process.env.TELEGRAM_WEBHOOK_SECRET)
    return res.sendStatus(401);
  res.sendStatus(200);
  try {
    const message = req.body && req.body.message;
    if (!message || !message.chat || !message.from || message.chat.type !== 'private' || String(message.chat.id) !== String(message.from.id)) return;
    const fromId = String(message.from.id);
    if (typeof message.text === 'string' && /^\/start(?:\s|$)/.test(message.text)) {
      const match = message.text.match(/^\/start\s+([a-f0-9]{48})$/);
      const nonce = match && match[1];
      const request = nonce && pending.get(nonce);
      if (request && request.expiresAt > Date.now()) {
        const existing = await pool.query('SELECT id FROM users WHERE telegram_id=$1', [fromId]);
        if (existing.rowCount) {
          await pool.query('INSERT INTO telegram_logins (nonce,user_id,expires_at) VALUES ($1,$2,now()+interval \'5 minutes\') ON CONFLICT (nonce) DO UPDATE SET user_id=EXCLUDED.user_id,expires_at=EXCLUDED.expires_at', [nonce, existing.rows[0].id]);
          await telegram('sendMessage', { chat_id: message.chat.id, text: 'Siz avval ro‘yxatdan o‘tgansiz. Saytga qaytishingiz mumkin.' });
        } else {
          await pool.query('INSERT INTO telegram_registration_states(nonce,telegram_id,expires_at) VALUES($1,$2,to_timestamp($3/1000.0)) ON CONFLICT(nonce) DO UPDATE SET telegram_id=EXCLUDED.telegram_id,expires_at=EXCLUDED.expires_at', [nonce, fromId, request.expiresAt]);
          await telegram('sendMessage', { chat_id: message.chat.id, text: 'Assalomu alaykum! Ro‘yxatdan o‘tish uchun ismingizni yuboring.' });
        }
        return;
      }
      await telegram('sendMessage', { chat_id: message.chat.id, text: 'Assalomu alaykum! Ro‘yxatdan o‘tishni saytdan boshlang.' });
      return;
    }
    const stateResult = await pool.query('SELECT * FROM telegram_registration_states WHERE telegram_id=$1 AND expires_at>now()', [fromId]);
    const registration = stateResult.rows[0];
    if (!registration) return;
    if (registrationLocks.has(registration.nonce)) return;
    registrationLocks.add(registration.nonce);
    try {
    if (!registration.first_name) {
      const firstName = typeof message.text === 'string' ? message.text.trim().slice(0, 80) : '';
      if (!firstName || firstName.startsWith('/')) return telegram('sendMessage', { chat_id: message.chat.id, text: 'Iltimos, ismingizni matn ko‘rinishida yuboring.' });
      await pool.query('UPDATE telegram_registration_states SET first_name=$1 WHERE nonce=$2', [firstName, registration.nonce]);
      return telegram('sendMessage', { chat_id: message.chat.id, text: 'Rahmat! Endi familiyangizni yuboring.' });
    }
    if (!registration.last_name) {
      const lastName = typeof message.text === 'string' ? message.text.trim().slice(0, 80) : '';
      if (!lastName || lastName.startsWith('/')) return telegram('sendMessage', { chat_id: message.chat.id, text: 'Iltimos, familiyangizni matn ko‘rinishida yuboring.' });
      await pool.query('UPDATE telegram_registration_states SET last_name=$1 WHERE nonce=$2', [lastName, registration.nonce]);
      return telegram('sendMessage', { chat_id: message.chat.id, text: 'Endi telefon raqamingizni tugma orqali yuboring.', reply_markup: { keyboard: [[{ text: '📱 Telefon raqamimni yuborish', request_contact: true }]], resize_keyboard: true, one_time_keyboard: true } });
    }
    const contact = message.contact;
    if (!contact || !contact.user_id || String(contact.user_id) !== fromId || !contact.phone_number) {
      return telegram('sendMessage', { chat_id: message.chat.id, text: 'Faqat o‘zingizning telefon raqamingizni maxsus tugma orqali yuboring.', reply_markup: { keyboard: [[{ text: '📱 Telefon raqamimni yuborish', request_contact: true }]], resize_keyboard: true, one_time_keyboard: true } });
    }
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      const current = await client.query('SELECT * FROM telegram_registration_states WHERE nonce=$1 AND telegram_id=$2 AND expires_at>now() FOR UPDATE', [registration.nonce, fromId]);
      if (!current.rowCount || !current.rows[0].first_name || !current.rows[0].last_name) { await client.query('ROLLBACK'); return; }
      const row = current.rows[0];
      const name = `${row.first_name} ${row.last_name}`;
      const inserted = await client.query('INSERT INTO users (name,first_name,last_name,phone_number,telegram_id,telegram_username) VALUES ($1,$2,$3,$4,$5,$6) ON CONFLICT (telegram_id) DO NOTHING RETURNING id', [name,row.first_name,row.last_name,contact.phone_number,fromId,message.from.username||null]);
      let userId = inserted.rows[0] && inserted.rows[0].id;
      if (!userId) { const existing=await client.query('SELECT id FROM users WHERE telegram_id=$1',[fromId]); userId=existing.rows[0].id; }
      await client.query('INSERT INTO telegram_logins(nonce,user_id,expires_at) VALUES($1,$2,now()+interval \'5 minutes\') ON CONFLICT(nonce) DO UPDATE SET user_id=EXCLUDED.user_id,expires_at=EXCLUDED.expires_at',[row.nonce,userId]);
      await client.query('DELETE FROM telegram_registration_states WHERE telegram_id=$1',[fromId]);
      await client.query('COMMIT');
    } catch (error) { await client.query('ROLLBACK'); throw error; }
    finally { client.release(); }
    await telegram('sendMessage', { chat_id: message.chat.id, text: 'Muvaffaqiyatli ro‘yxatdan o‘tdingiz! Saytga qayting, hisobingizga kiritilyapsiz.', reply_markup: { remove_keyboard: true } });
    } finally { registrationLocks.delete(registration.nonce); }
  } catch (error) { console.error('Telegram webhook error:', error); }
});

app.post('/api/auth/telegram/complete', async (req, res) => {
  const nonce = String(req.body.nonce || '');
  try {
    const result = await pool.query(
      `DELETE FROM telegram_logins WHERE nonce=$1 AND expires_at > now()
       RETURNING user_id`, [nonce]);
    if (!result.rowCount) return res.status(202).json({ pending: true });
    const userResult = await pool.query('SELECT id,name,telegram_id,telegram_username FROM users WHERE id=$1', [result.rows[0].user_id]);
    const user = userResult.rows[0];
    res.json({ token: makeToken(user), user: { id: user.id, uid: `tg_${user.telegram_id}`, displayName: user.name, email: user.telegram_username ? `@${user.telegram_username}` : 'Telegram foydalanuvchi', photoURL: null } });
  } catch (error) { console.error(error); res.status(500).json({ error: 'Telegram tasdiqlashida xatolik' }); }
});

app.post('/api/auth/telegram/widget', async (req, res) => {
  if (!validTelegramLogin(req.body)) return res.status(401).json({ error: 'Telegram tasdiqlashi yaroqsiz yoki muddati o‘tgan' });
  try {
    const { id } = req.body;
    const result = await pool.query('SELECT id,name,telegram_id,telegram_username FROM users WHERE telegram_id=$1', [String(id)]);
    if (!result.rowCount) return res.status(403).json({ error: 'Avval Telegram bot orqali ro‘yxatdan o‘ting' });
    const user = result.rows[0];
    res.json({ token: makeToken(user), user: { id: user.id, uid: `tg_${user.telegram_id}`, displayName: user.name, email: user.telegram_username ? `@${user.telegram_username}` : 'Telegram foydalanuvchi', photoURL: null } });
  } catch (error) { console.error(error); res.status(500).json({ error: 'Telegram orqali kirishda xatolik' }); }
});

app.post('/api/attempts', auth, async (req, res) => {
  const { test_name, score, total, answers } = req.body;
  if (!test_name || !Number.isInteger(score) || !Number.isInteger(total) || score < 0 || total < 1 || score > total)
    return res.status(400).json({ error: 'Test natijasi yaroqsiz' });
  try {
    await pool.query('INSERT INTO attempts (user_id,test_name,score,total,answers) VALUES ($1,$2,$3,$4,$5)', [req.user.id, test_name, score, total, JSON.stringify(answers || [])]);
    res.json({ ok: true });
  } catch (error) { console.error(error); res.status(500).json({ error: 'Natijani saqlab bo‘lmadi' }); }
});

app.get('/api/attempts', auth, async (req, res) => {
  try {
    const result = await pool.query('SELECT id,test_name,score,total,finished_at,answers FROM attempts WHERE user_id=$1 ORDER BY finished_at DESC LIMIT 100', [req.user.id]);
    res.json(result.rows.map((row) => ({
      ...(row.answers && typeof row.answers === 'object' ? row.answers : {}),
      id: row.id,
      categoryKey: row.test_name,
      score: row.score,
      total: row.total,
      percentage: Math.round((row.score / row.total) * 100),
      date: row.finished_at,
    })));
  } catch (error) { console.error(error); res.status(500).json({ error: 'Natijalarni yuklab bo‘lmadi' }); }
});

const port = Number(process.env.PORT || 3000);
app.listen(port, () => console.log(`API ${port}-portda`));

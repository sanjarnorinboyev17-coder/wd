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
  const name = String(req.body.name || '').trim().slice(0, 120);
  if (!name) return res.status(400).json({ error: 'Ismingizni kiriting' });
  const nonce = crypto.randomBytes(24).toString('hex');
  const expiresAt = Date.now() + 10 * 60 * 1000;
  pending.set(nonce, { name, expiresAt });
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
    const match = message && typeof message.text === 'string' && message.text.match(/^\/start\s+([a-f0-9]{48})$/);
    if (!match || !message.chat || !message.from || message.chat.type !== 'private' || String(message.chat.id) !== String(message.from.id)) return;
    const nonce = match[1];
    const request = pending.get(nonce);
    if (!request || request.expiresAt < Date.now()) {
      pending.delete(nonce);
      await telegram('sendMessage', { chat_id: message.chat.id, text: 'So‘rov muddati tugadi. Saytga qaytib, qayta urinib ko‘ring.' });
      return;
    }
    const user = await pool.query(
      `INSERT INTO users (name, telegram_id, telegram_username) VALUES ($1,$2,$3)
       ON CONFLICT (telegram_id) DO UPDATE SET name = EXCLUDED.name, telegram_username = EXCLUDED.telegram_username
       RETURNING id,name,telegram_id,telegram_username`,
      [request.name, String(message.from.id), message.from.username || null]);
    const profile = user.rows[0];
    pending.delete(nonce);
    await pool.query('INSERT INTO telegram_logins (nonce, user_id, expires_at) VALUES ($1,$2,now() + interval \'5 minutes\') ON CONFLICT (nonce) DO UPDATE SET user_id=EXCLUDED.user_id, expires_at=EXCLUDED.expires_at', [nonce, profile.id]);
    await telegram('sendMessage', { chat_id: message.chat.id, text: 'Telegram hisobingiz tasdiqlandi. Saytga qaytib davom etishingiz mumkin.' });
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
    const { id, username, first_name: firstName = '', last_name: lastName = '' } = req.body;
    const name = `${firstName} ${lastName}`.trim() || username || 'Telegram foydalanuvchi';
    const result = await pool.query(
      `INSERT INTO users (name, telegram_id, telegram_username) VALUES ($1,$2,$3)
       ON CONFLICT (telegram_id) DO UPDATE SET name=EXCLUDED.name, telegram_username=EXCLUDED.telegram_username
       RETURNING id,name,telegram_id,telegram_username`, [name, String(id), username || null]);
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

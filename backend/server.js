const express = require('express');
const { Pool } = require('pg');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) { console.error('JWT_SECRET yo\'q'); process.exit(1); }

const app = express();
app.use(express.json());

const pool = new Pool({
  host: 'db',
  user: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  database: process.env.POSTGRES_DB,
});

const makeToken = (u) =>
  jwt.sign({ id: u.id, email: u.email }, JWT_SECRET, { expiresIn: '7d' });

function auth(req, res, next) {
  try {
    const token = (req.headers.authorization || '').replace('Bearer ', '');
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch { res.status(401).json({ error: 'unauthorized' }); }
}

app.get('/api/health', async (req, res) => {
  const r = await pool.query('select now()');
  res.json({ ok: true, time: r.rows[0].now });
});

app.post('/api/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (!email || !password || password.length < 6)
    return res.status(400).json({ error: 'Email va kamida 6 belgili parol kerak' });
  try {
    const hash = await bcrypt.hash(password, 10);
    const r = await pool.query(
      'INSERT INTO users (name,email,password_hash) VALUES ($1,$2,$3) RETURNING id,name,email',
      [name || null, email.toLowerCase(), hash]);
    res.json({ token: makeToken(r.rows[0]), user: r.rows[0] });
  } catch (e) {
    if (e.code === '23505') return res.status(409).json({ error: 'Bu email band' });
    console.error(e);
    res.status(500).json({ error: 'server xatosi' });
  }
});

app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  const r = await pool.query('SELECT * FROM users WHERE email=$1', [(email || '').toLowerCase()]);
  const u = r.rows[0];
  if (!u || !(await bcrypt.compare(password || '', u.password_hash)))
    return res.status(401).json({ error: 'Email yoki parol noto\'g\'ri' });
  res.json({ token: makeToken(u), user: { id: u.id, name: u.name, email: u.email } });
});

app.post('/api/attempts', auth, async (req, res) => {
  const { test_name, score, total, answers } = req.body;
  await pool.query(
    'INSERT INTO attempts (user_id,test_name,score,total,answers) VALUES ($1,$2,$3,$4,$5)',
    [req.user.id, test_name, score, total, answers]);
  res.json({ ok: true });
});

app.get('/api/attempts', auth, async (req, res) => {
  const r = await pool.query(
    'SELECT id,test_name,score,total,finished_at FROM attempts WHERE user_id=$1 ORDER BY finished_at DESC',
    [req.user.id]);
  res.json(r.rows);
});

app.listen(3000, () => console.log('API 3000-portda'));
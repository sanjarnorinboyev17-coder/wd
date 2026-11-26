const express = require('express');
const { Pool } = require('pg');
const admin = require('firebase-admin');

admin.initializeApp({ projectId: process.env.FIREBASE_PROJECT_ID });

const app = express();
app.use(express.json());

const pool = new Pool({
  host: 'db',
  user: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  database: process.env.POSTGRES_DB,
});

async function auth(req, res, next) {
  try {
    const token = (req.headers.authorization || '').replace('Bearer ', '');
    req.fb = await admin.auth().verifyIdToken(token);
    next();
  } catch { res.status(401).json({ error: 'unauthorized' }); }
}

async function getUserId(fb) {
  const r = await pool.query(
    `INSERT INTO users (firebase_uid, email, name) VALUES ($1,$2,$3)
     ON CONFLICT (firebase_uid) DO UPDATE SET email = EXCLUDED.email
     RETURNING id`, [fb.uid, fb.email, fb.name || null]);
  return r.rows[0].id;
}

app.get('/api/health', async (req, res) => {
  const r = await pool.query('select now()');
  res.json({ ok: true, time: r.rows[0].now });
});

app.post('/api/attempts', auth, async (req, res) => {
  const { test_name, score, total, answers } = req.body;
  const uid = await getUserId(req.fb);
  await pool.query(
    'INSERT INTO attempts (user_id,test_name,score,total,answers) VALUES ($1,$2,$3,$4,$5)',
    [uid, test_name, score, total, answers]);
  res.json({ ok: true });
});

app.get('/api/attempts', auth, async (req, res) => {
  const uid = await getUserId(req.fb);
  const r = await pool.query(
    'SELECT id,test_name,score,total,finished_at FROM attempts WHERE user_id=$1 ORDER BY finished_at DESC', [uid]);
  res.json(r.rows);
});

app.listen(3000, () => console.log('API 3000-portda'));
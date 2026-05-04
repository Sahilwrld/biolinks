const router = require('express').Router();
const jwt = require('jsonwebtoken');
const db = require('../db');
const { createOTP, verifyOTP } = require('../otp');
const { sendOTP, sendWelcome } = require('../email');
const { otpLimiter } = require('../rateLimiter');
const authenticate = require('../authenticate');

function issueToken(userId) {
  return jwt.sign({ sub: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
}

// POST /auth/send-otp
router.post('/send-otp', otpLimiter, async (req, res) => {
  const { email } = req.body;
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Valid email required' });
  }

  const normalised = email.toLowerCase().trim();
  const code = await createOTP(normalised, 'login');
  await sendOTP(normalised, code, 'login');

  res.json({ message: 'OTP sent' });
});

// POST /auth/verify-otp
router.post('/verify-otp', otpLimiter, async (req, res) => {
  const { email, code } = req.body;
  if (!email || !code) return res.status(400).json({ error: 'email and code required' });

  const normalised = email.toLowerCase().trim();
  const valid = await verifyOTP(normalised, String(code).trim(), 'login');
  if (!valid) return res.status(401).json({ error: 'Invalid or expired code' });

  // Upsert user
  const { rows } = await db.query(
    `INSERT INTO users (email) VALUES ($1)
     ON CONFLICT (email) DO UPDATE SET updated_at = NOW()
     RETURNING id, email, handle, plan, is_admin, display_name, avatar_url`,
    [normalised]
  );
  const user = rows[0];

  const isNew = !user.handle;
  const token = issueToken(user.id);

  res.json({ token, user, isNew });
});

// POST /auth/admin/send-otp
router.post('/admin/send-otp', otpLimiter, async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: 'email required' });

  const normalised = email.toLowerCase().trim();

  // Only send admin OTP to users flagged as admin in DB
  const { rows } = await db.query(
    `SELECT id FROM users WHERE email = $1 AND is_admin = TRUE`,
    [normalised]
  );
  // Don't reveal whether the email is an admin — always return 200
  if (rows.length) {
    const code = await createOTP(normalised, 'admin');
    await sendOTP(normalised, code, 'admin');
  }

  res.json({ message: 'If that email has admin access, a code was sent.' });
});

// POST /auth/admin/verify-otp
router.post('/admin/verify-otp', otpLimiter, async (req, res) => {
  const { email, code } = req.body;
  if (!email || !code) return res.status(400).json({ error: 'email and code required' });

  const normalised = email.toLowerCase().trim();
  const valid = await verifyOTP(normalised, String(code).trim(), 'admin');
  if (!valid) return res.status(401).json({ error: 'Invalid or expired code' });

  const { rows } = await db.query(
    `SELECT id, email, is_admin FROM users WHERE email = $1 AND is_admin = TRUE`,
    [normalised]
  );
  if (!rows.length) return res.status(403).json({ error: 'Not an admin account' });

  const token = issueToken(rows[0].id);
  res.json({ token, user: rows[0] });
});

// GET /auth/me
router.get('/me', authenticate, async (req, res) => {
  res.json({ user: req.user });
});

// POST /auth/onboard  (set handle + display name after first login)
router.post('/onboard', authenticate, async (req, res) => {
  const { handle, displayName } = req.body;
  if (!handle) return res.status(400).json({ error: 'handle required' });

  const clean = handle.toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 30);
  if (clean.length < 3) return res.status(400).json({ error: 'Handle must be at least 3 characters' });

  const reserved = ['admin','api','dashboard','login','signup','explore','u','static','health'];
  if (reserved.includes(clean)) return res.status(400).json({ error: 'That handle is reserved' });

  const client = await db.getClient();
  try {
    await client.query('BEGIN');

    const conflict = await client.query(
      `SELECT id FROM users WHERE handle = $1 AND id != $2`,
      [clean, req.user.id]
    );
    if (conflict.rows.length) {
      await client.query('ROLLBACK');
      return res.status(409).json({ error: 'Handle already taken' });
    }

    await client.query(
      `UPDATE users SET handle = $1, display_name = $2, updated_at = NOW() WHERE id = $3`,
      [clean, displayName || clean, req.user.id]
    );

    // Create profile row
    const { rows } = await client.query(
      `INSERT INTO profiles (user_id, handle, display_name, is_published)
       VALUES ($1, $2, $3, FALSE)
       ON CONFLICT (handle) DO NOTHING
       RETURNING id`,
      [req.user.id, clean, displayName || clean]
    );

    await client.query('COMMIT');

    if (rows.length) {
      // Fire-and-forget welcome email
      sendWelcome(req.user.email, displayName, clean).catch(() => {});
    }

    res.json({ handle: clean });
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
});

// GET /auth/check-handle/:handle
router.get('/check-handle/:handle', async (req, res) => {
  const clean = req.params.handle.toLowerCase().replace(/[^a-z0-9_-]/g, '');
  const reserved = ['admin','api','dashboard','login','signup','explore','u','static','health'];
  if (reserved.includes(clean) || clean.length < 3) {
    return res.json({ available: false });
  }
  const { rows } = await db.query(
    `SELECT id FROM users WHERE handle = $1`,
    [clean]
  );
  res.json({ available: !rows.length });
});

module.exports = router;

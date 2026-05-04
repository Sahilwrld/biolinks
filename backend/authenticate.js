const jwt = require('jsonwebtoken');
const db = require('./db');

async function authenticate(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Missing token' });
  }

  const token = auth.slice(7);
  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }

  const { rows } = await db.query(
    `SELECT id, email, handle, plan, plan_expires_at, trial_ends_at, is_admin, is_banned, display_name, avatar_url
     FROM users WHERE id = $1`,
    [payload.sub]
  );

  if (!rows.length) return res.status(401).json({ error: 'User not found' });
  if (rows[0].is_banned) return res.status(403).json({ error: 'Account suspended' });

  req.user = rows[0];
  next();
}

module.exports = authenticate;

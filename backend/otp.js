const crypto = require('crypto');
const db = require('../db');

function generateCode() {
  // 6-digit cryptographically random code
  return String(crypto.randomInt(100000, 999999));
}

async function createOTP(email, purpose = 'login') {
  const code = generateCode();

  // Invalidate any existing unused OTPs for this email+purpose
  await db.query(
    `UPDATE otps SET used_at = NOW()
     WHERE email = $1 AND purpose = $2 AND used_at IS NULL`,
    [email, purpose]
  );

  await db.query(
    `INSERT INTO otps (email, code, purpose) VALUES ($1, $2, $3)`,
    [email, code, purpose]
  );

  return code;
}

async function verifyOTP(email, code, purpose = 'login') {
  const { rows } = await db.query(
    `SELECT id FROM otps
     WHERE email = $1
       AND code = $2
       AND purpose = $3
       AND used_at IS NULL
       AND expires_at > NOW()
     LIMIT 1`,
    [email, code, purpose]
  );

  if (!rows.length) return false;

  // Mark as used immediately (one-time)
  await db.query(`UPDATE otps SET used_at = NOW() WHERE id = $1`, [rows[0].id]);

  return true;
}

module.exports = { createOTP, verifyOTP };

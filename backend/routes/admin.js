const router = require('express').Router();
const db = require('../db');
const authenticate = require('../authenticate');
const requireAdmin = require('../requireAdmin');

// All admin routes require auth + admin flag
router.use(authenticate, requireAdmin);

// GET /admin/users?page=1&limit=50&q=search
router.get('/users', async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page ?? '1', 10));
  const limit = Math.min(100, parseInt(req.query.limit ?? '50', 10));
  const offset = (page - 1) * limit;
  const q = req.query.q ? `%${req.query.q}%` : null;

  const where = q ? `WHERE u.email ILIKE $3 OR u.handle ILIKE $3` : '';
  const params = q ? [limit, offset, q] : [limit, offset];

  const { rows } = await db.query(
    `SELECT u.id, u.email, u.handle, u.plan, u.is_admin, u.is_banned,
            u.is_verified, u.created_at, u.display_name,
            p.is_published,
            (SELECT COUNT(*) FROM events e JOIN profiles pr ON pr.id = e.profile_id WHERE pr.user_id = u.id) AS total_events
     FROM users u
     LEFT JOIN profiles p ON p.user_id = u.id
     ${where}
     ORDER BY u.created_at DESC
     LIMIT $1 OFFSET $2`,
    params
  );

  const { rows: total } = await db.query(
    `SELECT COUNT(*) FROM users u ${where}`,
    q ? [q] : []
  );

  res.json({ users: rows, total: parseInt(total[0].count, 10), page, limit });
});

// PATCH /admin/users/:id
router.patch('/users/:id', async (req, res) => {
  const allowed = ['plan', 'is_admin', 'is_banned', 'is_verified'];
  const updates = [];
  const values = [];
  let i = 1;

  for (const key of allowed) {
    if (req.body[key] !== undefined) {
      updates.push(`${key} = $${i}`);
      values.push(req.body[key]);
      i++;
    }
  }

  if (!updates.length) return res.status(400).json({ error: 'No valid fields' });

  // Prevent removing your own admin status
  if (req.params.id === req.user.id && req.body.is_admin === false) {
    return res.status(400).json({ error: 'Cannot remove your own admin status' });
  }

  values.push(req.params.id);
  const { rows } = await db.query(
    `UPDATE users SET ${updates.join(', ')} WHERE id = $${i} RETURNING id, email, plan, is_admin, is_banned`,
    values
  );

  if (!rows.length) return res.status(404).json({ error: 'User not found' });
  res.json(rows[0]);
});

// GET /admin/stats
router.get('/stats', async (req, res) => {
  const [users, profiles, events, plans] = await Promise.all([
    db.query(`SELECT COUNT(*) FROM users`),
    db.query(`SELECT COUNT(*) FROM profiles WHERE is_published = TRUE`),
    db.query(`SELECT COUNT(*) FROM events WHERE created_at > NOW() - INTERVAL '7 days'`),
    db.query(`SELECT plan, COUNT(*) FROM users GROUP BY plan`),
  ]);

  res.json({
    totalUsers: parseInt(users.rows[0].count, 10),
    publishedProfiles: parseInt(profiles.rows[0].count, 10),
    eventsLast7Days: parseInt(events.rows[0].count, 10),
    planBreakdown: plans.rows,
  });
});

// DELETE /admin/users/:id  — hard delete (use with caution)
router.delete('/users/:id', async (req, res) => {
  if (req.params.id === req.user.id) {
    return res.status(400).json({ error: 'Cannot delete yourself' });
  }
  await db.query(`DELETE FROM users WHERE id = $1`, [req.params.id]);
  res.status(204).end();
});

module.exports = router;

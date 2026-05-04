const router = require('express').Router();
const db = require('../db');
const authenticate = require('../authenticate');

// Helper: get profile_id for the authenticated user
async function getProfileId(userId) {
  const { rows } = await db.query(
    `SELECT id FROM profiles WHERE user_id = $1`,
    [userId]
  );
  return rows[0]?.id ?? null;
}

// GET /links  — list all links for current user's profile
router.get('/', authenticate, async (req, res) => {
  const profileId = await getProfileId(req.user.id);
  if (!profileId) return res.status(404).json({ error: 'Profile not found' });

  const { rows } = await db.query(
    `SELECT * FROM links WHERE profile_id = $1 ORDER BY position`,
    [profileId]
  );
  res.json(rows);
});

// POST /links  — create a link
router.post('/', authenticate, async (req, res) => {
  const profileId = await getProfileId(req.user.id);
  if (!profileId) return res.status(404).json({ error: 'Profile not found' });

  const { type = 'link', title, url, icon, thumbnail, config = {}, enabled = true } = req.body;

  // Get next position
  const { rows: pos } = await db.query(
    `SELECT COALESCE(MAX(position), -1) + 1 AS next FROM links WHERE profile_id = $1`,
    [profileId]
  );

  const { rows } = await db.query(
    `INSERT INTO links (profile_id, type, title, url, icon, thumbnail, config, position, enabled)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
     RETURNING *`,
    [profileId, type, title, url, icon, thumbnail, JSON.stringify(config), pos[0].next, enabled]
  );

  res.status(201).json(rows[0]);
});

// PATCH /links/:id  — update a link
router.patch('/:id', authenticate, async (req, res) => {
  const profileId = await getProfileId(req.user.id);
  if (!profileId) return res.status(404).json({ error: 'Profile not found' });

  const allowed = ['title', 'url', 'icon', 'thumbnail', 'config', 'enabled', 'type'];
  const updates = [];
  const values = [];
  let i = 1;

  for (const key of allowed) {
    if (req.body[key] !== undefined) {
      updates.push(`${key} = $${i}`);
      values.push(key === 'config' ? JSON.stringify(req.body[key]) : req.body[key]);
      i++;
    }
  }

  if (!updates.length) return res.status(400).json({ error: 'No fields provided' });

  values.push(req.params.id, profileId);
  const { rows } = await db.query(
    `UPDATE links SET ${updates.join(', ')} WHERE id = $${i} AND profile_id = $${i + 1} RETURNING *`,
    values
  );

  if (!rows.length) return res.status(404).json({ error: 'Link not found' });
  res.json(rows[0]);
});

// DELETE /links/:id
router.delete('/:id', authenticate, async (req, res) => {
  const profileId = await getProfileId(req.user.id);
  if (!profileId) return res.status(404).json({ error: 'Profile not found' });

  await db.query(
    `DELETE FROM links WHERE id = $1 AND profile_id = $2`,
    [req.params.id, profileId]
  );
  res.status(204).end();
});

// PUT /links/reorder  — update positions in bulk
router.put('/reorder', authenticate, async (req, res) => {
  const profileId = await getProfileId(req.user.id);
  if (!profileId) return res.status(404).json({ error: 'Profile not found' });

  const { order } = req.body; // [{ id, position }]
  if (!Array.isArray(order)) return res.status(400).json({ error: 'order array required' });

  const client = await db.getClient();
  try {
    await client.query('BEGIN');
    for (const item of order) {
      await client.query(
        `UPDATE links SET position = $1 WHERE id = $2 AND profile_id = $3`,
        [item.position, item.id, profileId]
      );
    }
    await client.query('COMMIT');
    res.json({ ok: true });
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
});

module.exports = router;

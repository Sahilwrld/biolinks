const router = require('express').Router();
const db = require('../db');
const authenticate = require('../authenticate');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const sharp = require('sharp');

// ─── File upload setup ────────────────────────────────────────────
const uploadDir = path.resolve(process.env.UPLOAD_DIR || './uploads');
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: uploadDir,
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `${req.user.id}-${Date.now()}${ext}`);
  },
});
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    cb(null, /image\/(jpeg|png|gif|webp)/.test(file.mimetype));
  },
});

// ─── GET /profiles/me  (authenticated user's own profile) ─────────
router.get('/me', authenticate, async (req, res) => {
  const { rows } = await db.query(
    `SELECT p.*,
       COALESCE(json_agg(l ORDER BY l.position) FILTER (WHERE l.id IS NOT NULL), '[]') AS links
     FROM profiles p
     LEFT JOIN links l ON l.profile_id = p.id
     WHERE p.user_id = $1
     GROUP BY p.id`,
    [req.user.id]
  );
  if (!rows.length) return res.status(404).json({ error: 'Profile not found' });
  res.json(rows[0]);
});

// ─── PATCH /profiles/me ────────────────────────────────────────────
router.patch('/me', authenticate, async (req, res) => {
  const allowed = ['display_name', 'bio', 'theme', 'seo_title', 'seo_desc', 'is_published', 'category'];
  const updates = [];
  const values = [];
  let i = 1;

  for (const key of allowed) {
    if (req.body[key] !== undefined) {
      updates.push(`${key} = $${i}`);
      values.push(typeof req.body[key] === 'object' ? JSON.stringify(req.body[key]) : req.body[key]);
      i++;
    }
  }

  if (!updates.length) return res.status(400).json({ error: 'No valid fields provided' });

  values.push(req.user.id);
  const { rows } = await db.query(
    `UPDATE profiles SET ${updates.join(', ')} WHERE user_id = $${i} RETURNING *`,
    values
  );

  if (!rows.length) return res.status(404).json({ error: 'Profile not found' });
  res.json(rows[0]);
});

// ─── POST /profiles/me/avatar ──────────────────────────────────────
router.post('/me/avatar', authenticate, upload.single('avatar'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No image uploaded' });

  const outPath = path.join(uploadDir, `avatar-${req.user.id}.webp`);
  await sharp(req.file.path)
    .resize(400, 400, { fit: 'cover' })
    .webp({ quality: 85 })
    .toFile(outPath);

  fs.unlinkSync(req.file.path);

  const avatarUrl = `/uploads/avatar-${req.user.id}.webp`;
  await db.query(
    `UPDATE profiles SET avatar_url = $1 WHERE user_id = $2`,
    [avatarUrl, req.user.id]
  );
  await db.query(`UPDATE users SET avatar_url = $1 WHERE id = $2`, [avatarUrl, req.user.id]);

  res.json({ avatar_url: avatarUrl });
});

// ─── GET /profiles/:handle  (public) ──────────────────────────────
router.get('/:handle', async (req, res) => {
  const handle = req.params.handle.toLowerCase();
  const { rows } = await db.query(
    `SELECT p.id, p.handle, p.display_name, p.bio, p.avatar_url, p.theme,
            p.seo_title, p.seo_desc, p.verified, p.category, p.is_published,
            u.plan,
            COALESCE(json_agg(l ORDER BY l.position) FILTER (WHERE l.id IS NOT NULL AND l.enabled = TRUE), '[]') AS links
     FROM profiles p
     JOIN users u ON u.id = p.user_id
     LEFT JOIN links l ON l.profile_id = p.id
     WHERE p.handle = $1
     GROUP BY p.id, u.plan`,
    [handle]
  );

  if (!rows.length || !rows[0].is_published) {
    return res.status(404).json({ error: 'Profile not found' });
  }

  res.json(rows[0]);
});

module.exports = router;

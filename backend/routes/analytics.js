const router = require('express').Router();
const db = require('../db');
const authenticate = require('../authenticate');
const { analyticsLimiter } = require('../rateLimiter');

// Detect device from User-Agent string
function detectDevice(ua = '') {
  if (/Mobi|Android|iPhone/i.test(ua)) return 'mobile';
  if (/iPad|Tablet/i.test(ua)) return 'tablet';
  if (ua) return 'desktop';
  return 'unknown';
}

// POST /analytics/event  (public — called from profile page)
router.post('/event', analyticsLimiter, async (req, res) => {
  const { handle, linkId, eventType, referrer } = req.body;
  if (!handle || !eventType) return res.status(400).json({ error: 'handle and eventType required' });

  const validTypes = ['view', 'click', 'email_capture'];
  if (!validTypes.includes(eventType)) return res.status(400).json({ error: 'Invalid eventType' });

  const { rows } = await db.query(
    `SELECT id FROM profiles WHERE handle = $1 AND is_published = TRUE`,
    [handle.toLowerCase()]
  );
  if (!rows.length) return res.status(404).json({ error: 'Profile not found' });

  const profileId = rows[0].id;
  const device = detectDevice(req.headers['user-agent']);

  await db.query(
    `INSERT INTO events (profile_id, link_id, event_type, referrer, device)
     VALUES ($1, $2, $3, $4, $5)`,
    [profileId, linkId || null, eventType, referrer || null, device]
  );

  // Increment click_count on the link for quick lookup
  if (eventType === 'click' && linkId) {
    await db.query(
      `UPDATE links SET click_count = click_count + 1 WHERE id = $1 AND profile_id = $2`,
      [linkId, profileId]
    );
  }

  res.status(204).end();
});

// GET /analytics/summary?period=7d|30d|90d
router.get('/summary', authenticate, async (req, res) => {
  const periods = { '7d': 7, '30d': 30, '90d': 90 };
  const days = periods[req.query.period] ?? 7;

  const { rows: profile } = await db.query(
    `SELECT id FROM profiles WHERE user_id = $1`,
    [req.user.id]
  );
  if (!profile.length) return res.status(404).json({ error: 'Profile not found' });
  const profileId = profile[0].id;

  const [views, clicks, topLinks, deviceBreakdown, referrers, dailyViews, dailyClicks] =
    await Promise.all([
      db.query(
        `SELECT COUNT(*) AS count FROM events
         WHERE profile_id = $1 AND event_type = 'view'
           AND created_at > NOW() - INTERVAL '${days} days'`,
        [profileId]
      ),
      db.query(
        `SELECT COUNT(*) AS count FROM events
         WHERE profile_id = $1 AND event_type = 'click'
           AND created_at > NOW() - INTERVAL '${days} days'`,
        [profileId]
      ),
      db.query(
        `SELECT l.id, l.title, l.url, l.click_count,
                COUNT(e.id) AS recent_clicks
         FROM links l
         LEFT JOIN events e ON e.link_id = l.id
           AND e.event_type = 'click'
           AND e.created_at > NOW() - INTERVAL '${days} days'
         WHERE l.profile_id = $1
         GROUP BY l.id
         ORDER BY recent_clicks DESC
         LIMIT 10`,
        [profileId]
      ),
      db.query(
        `SELECT device, COUNT(*) AS count FROM events
         WHERE profile_id = $1 AND event_type = 'view'
           AND created_at > NOW() - INTERVAL '${days} days'
         GROUP BY device`,
        [profileId]
      ),
      db.query(
        `SELECT referrer, COUNT(*) AS count FROM events
         WHERE profile_id = $1 AND event_type = 'view'
           AND referrer IS NOT NULL
           AND created_at > NOW() - INTERVAL '${days} days'
         GROUP BY referrer
         ORDER BY count DESC
         LIMIT 10`,
        [profileId]
      ),
      db.query(
        `SELECT DATE(created_at) AS day, COUNT(*) AS count
         FROM events
         WHERE profile_id = $1 AND event_type = 'view'
           AND created_at > NOW() - INTERVAL '${days} days'
         GROUP BY day ORDER BY day`,
        [profileId]
      ),
      db.query(
        `SELECT DATE(created_at) AS day, COUNT(*) AS count
         FROM events
         WHERE profile_id = $1 AND event_type = 'click'
           AND created_at > NOW() - INTERVAL '${days} days'
         GROUP BY day ORDER BY day`,
        [profileId]
      ),
    ]);

  res.json({
    period: `${days}d`,
    views: parseInt(views.rows[0].count, 10),
    clicks: parseInt(clicks.rows[0].count, 10),
    topLinks: topLinks.rows,
    devices: deviceBreakdown.rows,
    referrers: referrers.rows,
    daily: {
      views: dailyViews.rows,
      clicks: dailyClicks.rows,
    },
  });
});

// GET /analytics/export?period=30d  — CSV download
router.get('/export', authenticate, async (req, res) => {
  const days = parseInt(req.query.days ?? '30', 10);
  const { rows: profile } = await db.query(
    `SELECT id FROM profiles WHERE user_id = $1`,
    [req.user.id]
  );
  if (!profile.length) return res.status(404).json({ error: 'Profile not found' });

  const { rows } = await db.query(
    `SELECT e.event_type, e.created_at, e.device, e.referrer, l.title AS link_title, l.url AS link_url
     FROM events e
     LEFT JOIN links l ON l.id = e.link_id
     WHERE e.profile_id = $1 AND e.created_at > NOW() - INTERVAL '${days} days'
     ORDER BY e.created_at DESC`,
    [profile[0].id]
  );

  const header = 'event_type,created_at,device,referrer,link_title,link_url\n';
  const csv = rows.map((r) =>
    [r.event_type, r.created_at.toISOString(), r.device || '', r.referrer || '', r.link_title || '', r.link_url || '']
      .map((v) => `"${String(v).replace(/"/g, '""')}"`)
      .join(',')
  ).join('\n');

  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', `attachment; filename="analytics-${days}d.csv"`);
  res.send(header + csv);
});

// POST /analytics/email-capture  (public)
router.post('/email-capture', async (req, res) => {
  const { handle, linkId, email, name } = req.body;
  if (!handle || !email) return res.status(400).json({ error: 'handle and email required' });

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Invalid email address' });
  }

  const { rows } = await db.query(
    `SELECT id FROM profiles WHERE handle = $1 AND is_published = TRUE`,
    [handle.toLowerCase()]
  );
  if (!rows.length) return res.status(404).json({ error: 'Profile not found' });

  const profileId = rows[0].id;

  await db.query(
    `INSERT INTO email_captures (profile_id, link_id, email, name) VALUES ($1, $2, $3, $4)
     ON CONFLICT DO NOTHING`,
    [profileId, linkId || null, email.toLowerCase().trim(), name || null]
  );

  await db.query(
    `INSERT INTO events (profile_id, link_id, event_type) VALUES ($1, $2, 'email_capture')`,
    [profileId, linkId || null]
  );

  res.json({ ok: true });
});

// GET /analytics/email-captures  (authenticated)
router.get('/email-captures', authenticate, async (req, res) => {
  const { rows: profile } = await db.query(
    `SELECT id FROM profiles WHERE user_id = $1`,
    [req.user.id]
  );
  if (!profile.length) return res.status(404).json({ error: 'Profile not found' });

  const { rows } = await db.query(
    `SELECT ec.email, ec.name, ec.created_at, l.title AS source_link
     FROM email_captures ec
     LEFT JOIN links l ON l.id = ec.link_id
     WHERE ec.profile_id = $1
     ORDER BY ec.created_at DESC`,
    [profile[0].id]
  );

  res.json(rows);
});

module.exports = router;

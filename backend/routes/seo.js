const router = require('express').Router();
const fs = require('fs');
const path = require('path');
const db = require('../db');

const SITE_URL = process.env.SITE_URL || 'https://yourdomain.com';
const SITE_NAME = process.env.SITE_NAME || 'BioLinks';

// Crawler User-Agent patterns
const CRAWLER_RE = /facebookexternalhit|twitterbot|whatsapp|telegrambot|slackbot|linkedinbot|discordbot|googlebot|bingbot|applebot|iframely|embedly|pinterest|preview/i;

function isCrawler(ua) {
  return CRAWLER_RE.test(ua || '');
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildProfileHTML(profile) {
  const title       = escapeHtml(profile.display_name || profile.handle);
  const description = escapeHtml(profile.bio || `Check out ${title}'s links on ${SITE_NAME}`);
  const image       = profile.avatar_url
    ? (profile.avatar_url.startsWith('http') ? profile.avatar_url : `${SITE_URL}${profile.avatar_url}`)
    : `${SITE_URL}/og-default.png`;
  const url         = `${SITE_URL}/u/${profile.handle}`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title} | ${SITE_NAME}</title>
  <meta name="description" content="${description}" />
  <link rel="canonical" href="${url}" />
  <link rel="icon" type="image/svg+xml" href="${SITE_URL}/favicon.svg" />

  <!-- Open Graph -->
  <meta property="og:type"        content="profile" />
  <meta property="og:site_name"   content="${SITE_NAME}" />
  <meta property="og:title"       content="${title}" />
  <meta property="og:description" content="${description}" />
  <meta property="og:image"       content="${image}" />
  <meta property="og:image:width" content="400" />
  <meta property="og:image:height" content="400" />
  <meta property="og:url"         content="${url}" />

  <!-- Twitter card -->
  <meta name="twitter:card"        content="summary" />
  <meta name="twitter:title"       content="${title}" />
  <meta name="twitter:description" content="${description}" />
  <meta name="twitter:image"       content="${image}" />

  <!-- JSON-LD structured data -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "${title}",
    "description": "${description}",
    "image": "${image}",
    "url": "${url}"${profile.category ? `,\n    "jobTitle": "${escapeHtml(profile.category)}"` : ''}
  }
  </script>

  <!-- Redirect real browsers to the SPA immediately -->
  <script>
    if (!/bot|crawler|spider|facebook|twitter|whatsapp|telegram|slack|linkedin|discord|google|bing|apple|iframely|embedly|pinterest|preview/i.test(navigator.userAgent)) {
      window.location.replace(window.location.href);
    }
  </script>
</head>
<body>
  <h1>${title}</h1>
  <p>${description}</p>
  <a href="${url}">View ${title}'s page</a>
</body>
</html>`;
}

// ── GET /u/:handle — serve OG-rich HTML to crawlers, pass through to SPA for browsers ──
router.get('/u/:handle', async (req, res, next) => {
  // Real browsers: let the SPA handle it
  if (!isCrawler(req.headers['user-agent'])) return next();

  const handle = req.params.handle.toLowerCase();
  const { rows } = await db.query(
    `SELECT handle, display_name, bio, avatar_url, category, is_published
     FROM profiles WHERE handle = $1`,
    [handle]
  );

  if (!rows.length || !rows[0].is_published) {
    return res.status(404).send('<html><body><h1>Profile not found</h1></body></html>');
  }

  res.setHeader('Cache-Control', 'public, max-age=300'); // 5 min crawler cache
  res.send(buildProfileHTML(rows[0]));
});

// ── GET /sitemap.xml ──────────────────────────────────────────────────────────
router.get('/sitemap.xml', async (req, res) => {
  const { rows } = await db.query(
    `SELECT handle, updated_at FROM profiles WHERE is_published = TRUE ORDER BY updated_at DESC`
  );

  const urls = [
    { loc: SITE_URL, priority: '1.0', changefreq: 'weekly' },
    { loc: `${SITE_URL}/auth/login`,  priority: '0.5', changefreq: 'monthly' },
    { loc: `${SITE_URL}/auth/signup`, priority: '0.7', changefreq: 'monthly' },
    ...rows.map(r => ({
      loc: `${SITE_URL}/u/${r.handle}`,
      lastmod: r.updated_at.toISOString().split('T')[0],
      priority: '0.8',
      changefreq: 'weekly',
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url>
    <loc>${u.loc}</loc>${u.lastmod ? `\n    <lastmod>${u.lastmod}</lastmod>` : ''}
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

  res.setHeader('Content-Type', 'application/xml');
  res.setHeader('Cache-Control', 'public, max-age=3600'); // 1 hour
  res.send(xml);
});

// ── GET /robots.txt ───────────────────────────────────────────────────────────
router.get('/robots.txt', (req, res) => {
  res.setHeader('Content-Type', 'text/plain');
  res.send(`User-agent: *
Allow: /
Disallow: /api/
Disallow: /dashboard
Disallow: /admin
Disallow: /auth/

Sitemap: ${SITE_URL}/sitemap.xml
`);
});

module.exports = router;
module.exports.isCrawler = isCrawler;

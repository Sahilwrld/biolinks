require('dotenv').config();
const express = require('express');
const helmet  = require('helmet');
const cors    = require('cors');
const morgan  = require('morgan');
const path    = require('path');
const fs      = require('fs');
const rfs     = require('rotating-file-stream');
const { apiLimiter } = require('./rateLimiter');

const app = express();

// ─── Access logging ──────────────────────────────────────────────────
const logDir = path.join(__dirname, 'logs');
fs.mkdirSync(logDir, { recursive: true });

// Rotate access log daily, keep 14 days
const accessLogStream = rfs.createStream('access.log', {
  interval: '1d',
  path: logDir,
  maxFiles: 14,
  compress: 'gzip',
});

// Combined format to file, dev format to console
app.use(morgan('combined', { stream: accessLogStream }));
if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

// ─── Security headers ────────────────────────────────────────────────
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
  contentSecurityPolicy: false,
}));

// ─── CORS ───────────────────────────────────────────────────────────
const allowedOrigins = (process.env.FRONTEND_URL || 'http://localhost:5173').split(',').map(s => s.trim());
app.use(cors({
  origin: (origin, cb) => {
    if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
    cb(new Error('Not allowed by CORS'));
  },
  credentials: true,
}));

// ─── Body parsing ────────────────────────────────────────────────────
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

// ─── Static: uploads ────────────────────────────────────────────────
const uploadDir = path.resolve(process.env.UPLOAD_DIR || './uploads');
app.use('/uploads', express.static(uploadDir));

// ─── Serve built React SPA in production ────────────────────────────
const FRONTEND_DIST = path.resolve(process.env.FRONTEND_DIST || '../frontend/dist');
const distExists = fs.existsSync(FRONTEND_DIST);
if (distExists) {
  app.use(express.static(FRONTEND_DIST, {
    maxAge: '1y',
    immutable: true,
    setHeaders: (res, filePath) => {
      if (filePath.endsWith('index.html')) {
        res.setHeader('Cache-Control', 'no-cache');
      }
    },
  }));
}

// ─── SEO routes — OG tags, sitemap, robots.txt ──────────────────────
app.use('/', require('./routes/seo'));

// ─── Global API rate limit ──────────────────────────────────────────
app.use('/api', apiLimiter);

// ─── API Routes ──────────────────────────────────────────────────────
app.use('/api/auth',      require('./routes/auth'));
app.use('/api/profiles',  require('./routes/profiles'));
app.use('/api/links',     require('./routes/links'));
app.use('/api/analytics', require('./routes/analytics'));
app.use('/api/admin',     require('./routes/admin'));

// ─── Health check ────────────────────────────────────────────────────
app.get('/health', (req, res) => res.json({ ok: true, ts: new Date().toISOString() }));

// ─── SPA fallback ────────────────────────────────────────────────────
if (distExists) {
  app.get('*', (req, res) => {
    res.setHeader('Cache-Control', 'no-cache');
    res.sendFile(path.join(FRONTEND_DIST, 'index.html'));
  });
}

// ─── 404 (API-only mode) ─────────────────────────────────────────────
app.use((req, res) => res.status(404).json({ error: 'Not found' }));

// ─── Error handler ────────────────────────────────────────────────────
app.use((err, req, res, _next) => {
  if (process.env.NODE_ENV !== 'production') console.error(err);
  const status = err.status || err.statusCode || 500;
  res.status(status).json({ error: err.message || 'Internal server error' });
});

// ─── Start ────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`BioLinks API running on port ${PORT} [${process.env.NODE_ENV || 'development'}]`);
  console.log(`Access logs → ${path.join(logDir, 'access.log')}`);
  if (distExists) console.log(`Serving frontend from: ${FRONTEND_DIST}`);
});

module.exports = app;

# BioLinks

A full-stack bio link platform — Linktree alternative built with React 18, Node.js/Express, and PostgreSQL.

> **Note:** This is a React app — you cannot open `frontend/index.html` directly in a browser.
> You must run the dev server (`npm run dev`) or build it first (`npm run build`). See setup below.

---

## Quick Start (Local)

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/biolinks.git
cd biolinks

# 2. Install all dependencies (backend + frontend)
npm run install:all

# 3. Configure the backend
cp backend/.env.example backend/.env
# → Open backend/.env and fill in DATABASE_URL, JWT_SECRET, SMTP_* values

# 4. Run database migrations (creates all tables in Supabase)
npm run migrate

# 5. Start both servers (runs on :3001 and :5173)
npm run dev

# Open http://localhost:5173 in your browser
```

---

## Project Structure

```
biolinks/
├── backend/              Node.js + Express API server
│   ├── src/
│   │   ├── server.js     Entry point (Morgan logging, routes)
│   │   ├── db/           PostgreSQL pool + migrations
│   │   ├── middleware/   JWT auth, rate limiter, admin guard
│   │   ├── routes/       auth, profiles, links, analytics, admin, seo
│   │   ├── services/     Email (SMTP) + OTP generation
│   │   └── logs/         Rotating access logs (auto-created)
│   ├── uploads/          Avatar storage (auto-created)
│   ├── .env.example      All required environment variables
│   ├── nodemon.json      Dev reload config
│   ├── railway.json      Railway deploy config
│   └── Procfile          Heroku / Railway process file
│
├── frontend/             React 18 + Vite SPA
│   ├── src/
│   │   ├── lib/api.js    Central API client (all fetch calls)
│   │   ├── data/         Themes, icon packs, app config
│   │   ├── components/   PhoneMockup, Nav, Footer, LiveBackground
│   │   └── pages/        All 13 pages
│   ├── public/           favicon.svg, manifest.json
│   ├── index.html        HTML shell (requires build/dev server)
│   ├── vercel.json       Vercel deploy config
│   └── netlify.toml      Netlify deploy config
│
├── docs/
│   ├── SETUP.md          Full setup guide (Supabase, SMTP, admin)
│   ├── API.md            API reference (every endpoint)
│   ├── DEPLOYMENT.md     Railway / Vercel / VPS deployment
│   ├── ARCHITECTURE.md   System diagrams and data flow
│   └── CHECKLIST.md      Improvement roadmap
│
├── .github/workflows/
│   ├── ci.yml            PR syntax checks + build validation
│   └── deploy.yml        Main branch build + deploy
│
├── package.json          Root scripts (install:all, dev, build, migrate)
├── CHANGELOG.md
└── README.md
```

---

## Deployment (Two options)

### Option 1 — Vercel (frontend) + Railway (backend) — Recommended

**Backend → Railway**
1. Push this repo to GitHub
2. Go to [railway.app](https://railway.app) → New Project → Deploy from GitHub
3. Select the repo, set **Root Directory** to `backend`
4. Add environment variables (copy from `backend/.env.example`)
5. Railway detects Node.js and runs `npm start` automatically
6. Copy the Railway URL (e.g. `https://biolinks-backend.up.railway.app`)

**Frontend → Vercel**
1. Go to [vercel.com](https://vercel.com) → New Project → Import GitHub repo
2. Set **Root Directory** to `frontend`
3. Add environment variable: `VITE_API_URL=https://your-railway-url.up.railway.app`
4. Deploy — Vercel builds and serves the React app automatically

**Update backend CORS:**
In Railway environment variables, set:
```
FRONTEND_URL=https://your-vercel-url.vercel.app
```

---

### Option 2 — Single Server (backend serves frontend)

```bash
# Build the frontend
cd frontend && npm run build

# In backend/.env:
FRONTEND_DIST=../frontend/dist
NODE_ENV=production

# Start one process, serves everything on port 3001
cd ../backend && npm start
```

Point your domain at port 3001. Full Nginx + SSL guide in [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

---

## First Login & Admin

1. Open the app → **Start Free Trial** → enter your email
2. Check inbox for the 6-digit code → enter it → pick a handle
3. To grant yourself admin access, run in **Supabase SQL Editor**:
   ```sql
   UPDATE users SET is_admin = TRUE WHERE email = 'your@email.com';
   ```
4. Reload the app — Admin button appears in the dashboard sidebar

---

## Environment Variables

| Variable | Where | Description |
|---|---|---|
| `DATABASE_URL` | backend | Supabase connection string (port 5432) |
| `JWT_SECRET` | backend | Random 48-byte hex string |
| `SMTP_HOST/PORT/USER/PASS` | backend | Email provider credentials |
| `SITE_URL` | backend | Your public domain (https://...) |
| `FRONTEND_URL` | backend | Frontend origin (for CORS) |
| `VITE_API_URL` | frontend | Backend API URL |

Full list in [backend/.env.example](backend/.env.example).

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, Tailwind CSS, Framer Motion |
| Backend | Node.js 20, Express 4 |
| Database | PostgreSQL (Supabase) |
| Auth | Email OTP → JWT |
| Email | Nodemailer (any SMTP) |
| Logging | Morgan + rotating-file-stream |
| Deploy | Railway (backend), Vercel/Netlify (frontend) |

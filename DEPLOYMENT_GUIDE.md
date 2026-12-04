# Rooh — Emotional Sanctuary Journal | Production Deployment Guide

This guide explains how to deploy **Rooh** end-to-end with:
- **Database:** MongoDB Atlas
- **Backend API (Node.js + Express + Mongoose):** Render
- **Frontend (React + Vite):** Cloudflare Pages
- **Unified Local Configuration:** Single root `.env` file

---

## 1. Repository Layout

```text
.
├── .env                  # Unified local credentials (excluded from Git via .gitignore)
├── .env.example          # Safe template showing required environment keys
├── .gitignore            # Ignores node_modules, .env, dist, logs
├── DEPLOYMENT_GUIDE.md   # This guide
├── backend/              # Node.js + Express + Mongoose API
│   ├── package.json
│   └── src/
└── frontend/             # React + Vite + Tailwind CSS SPA
    ├── package.json
    ├── public/_redirects # Cloudflare Pages SPA fallback routing
    └── src/
```

> **Note:** Both `frontend/vite.config.js` (`envDir: '..'`) and `backend/src/config/env.js` automatically read from the single root `.env` file in local development, while falling back to platform-injected environment variables in production (Render / Cloudflare).

---

## 2. Prepare MongoDB Atlas (Required Before Render)

1. Log in to [MongoDB Atlas](https://cloud.mongodb.com/).
2. Open your cluster (`cluster0`) and go to **Security → Network Access**.
3. Click **Add IP Address** and add `0.0.0.0/0` (Allow Access from Anywhere) — this is required because Render free/standard Web Services use dynamic outbound IP addresses.
4. Verify your database user (`MONGODB_USERNAME`) has **Read and write to any database** permissions under **Security → Database Access**.
5. Keep your `MONGODB_URI` ready (without trailing spaces or quotes).

---

## 3. Deploy the Backend on Render

1. Push your repository to GitHub/GitLab (confirm `.env` is **not** committed — `.gitignore` excludes it automatically).
2. Sign in to [Render](https://dashboard.render.com/) and click **New + → Web Service**.
3. Connect your repository and configure:
   - **Name:** `rooh-sanctuary-api`
   - **Region:** Closest to your users / MongoDB cluster
   - **Branch:** `main`
   - **Root Directory:** `backend`
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Health Check Path:** `/api/health`
4. Open **Environment → Environment Variables** and add:

   | Key | Value |
   | --- | --- |
   | `NODE_ENV` | `production` |
   | `PORT` | `10000` *(Render assigns `PORT` automatically; setting `10000` or leaving default works)* |
   | `MONGODB_URI` | Your MongoDB Atlas SRV connection string |
   | `MONGODB_DB_NAME` | `rooh_sanctuary` |
   | `JWT_SECRET` | A strong random 32+ character secret |
   | `JWT_EXPIRES_IN` | `30d` |
   | `CORS_ORIGIN` | `http://localhost:5173` *(you will update this in Step 5 once Cloudflare gives you your `.pages.dev` URL)* |

5. Click **Create Web Service** and wait for the deploy to finish.
6. Copy your live Render URL, for example:
   `https://rooh-sanctuary-api.onrender.com`
7. Test the health endpoint in your browser:
   `https://rooh-sanctuary-api.onrender.com/api/health`
   It should return HTTP `200` with `"status": "ok"` and `"database": "connected"`.

---

## 4. Deploy the Frontend on Cloudflare Pages

1. Sign in to [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages → Create → Pages → Connect to Git**.
2. Select your repository and configure build settings:
   - **Project name:** `rooh-sanctuary`
   - **Production branch:** `main`
   - **Framework preset:** `Vite` (or `None`)
   - **Root directory (Path):** `frontend`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. Under **Environment variables (Production & Preview)**, add:

   | Variable | Value |
   | --- | --- |
   | `VITE_APP_NAME` | `Rooh` |
   | `VITE_API_URL` | `https://rooh-sanctuary-api.onrender.com/api` *(replace with your exact Render URL + `/api`)* |

4. Click **Save and Deploy**.
5. Once deployed, note your Cloudflare Pages URL, for example:
   `https://rooh-sanctuary.pages.dev` (and any custom domain if you attach one).

> **SPA Routing Note:**
> - **Cloudflare Workers (Static Assets):** `frontend/wrangler.jsonc` (`"directory": "./dist"`, `"not_found_handling": "single-page-application"`) handles Vite `dist/` asset serving and React Router SPA fallback automatically. Set **Root directory** to `frontend`, **Build command** to `npm install && npm run build`, and **Deploy command** to `npx wrangler deploy`.
> - **Cloudflare Pages:** Cloudflare Pages serves `/index.html` automatically for unmatched routes when no `404.html` is present (avoid adding `/* /index.html 200` in `_redirects` if using Workers, as Workers rejects it with `[code: 100324]`).

---

## 5. Connect Cloudflare Pages Frontend ↔ Render Backend (CORS)

Now that Cloudflare Pages has assigned your production domain:

1. Go back to **Render Dashboard → `rooh-sanctuary-api` → Environment**.
2. Update `CORS_ORIGIN` to include your exact Cloudflare URL(s), comma-separated with **no trailing slash**:
   ```text
   https://rooh-sanctuary.pages.dev,https://your-custom-domain.com
   ```
   *(If you also want local dev to hit it, keep `http://localhost:5173` in the comma-separated list.)*
3. Click **Save Changes** — Render will automatically redeploy with the updated CORS allowlist.

---

## 6. Post-Deployment Verification Checklist

1. Open your Cloudflare Pages URL (`https://rooh-sanctuary.pages.dev`).
2. Verify **Sanctuary (`/`)** loads Noor's seeded entries, greeting, and Mood Tapestry count from MongoDB.
3. Click a mood pill (**How is your heart feeling today?**) and verify it persists after refreshing.
4. Go to **Write (`/write`)**, compose a reflection, click **Seal & Rest**, and confirm it appears on **Sanctuary** and persists in MongoDB.
5. Go to **Whispers (`/whispers`)**, test category filtering, **Send warmth**, bookmarking a whisper to Comforts Held, and releasing a new whisper.
6. Go to **Reflections (`/reflections`)**, click pebbles in **Mood Tapestry**, open a sealed letter in **Unsent Letters Vault** (demo PIN: `2026`), and test **Export Sanctuary Archive**.
7. If you see a CORS error in browser DevTools, confirm `CORS_ORIGIN` on Render matches the browser's `Origin` header **exact scheme + hostname** (no trailing `/`), and confirm `VITE_API_URL` on Cloudflare ends with `/api`.

---

## 7. Running Locally

```bash
# Terminal 1 — Backend
cd backend
npm install
npm run dev

# Terminal 2 — Frontend
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173` and communicates with the backend at `http://localhost:5000/api` using the single root `.env` file.

---

## 8. Google Search Console, GA4, GTM & Bing Webmaster Setup

All analytics and webmaster verification tags are configured through frontend environment variables (none are hardcoded or assumed active until you supply your IDs):

| Variable | Purpose | Where to Set |
| --- | --- | --- |
| `VITE_SITE_URL` | Canonical URL & Schema.org base (`https://rooh-diary.tamannapaul99.workers.dev`) | Cloudflare Build Env & `.env` |
| `VITE_GA4_MEASUREMENT_ID` | Google Analytics 4 (`G-XXXXXXXXXX`) | Cloudflare Build Env & `.env` |
| `VITE_GTM_ID` | Google Tag Manager (`GTM-XXXXXXX`) | Cloudflare Build Env & `.env` |
| `VITE_GOOGLE_SITE_VERIFICATION` | Google Search Console HTML `<meta>` verification token | Cloudflare Build Env & `.env` |
| `VITE_BING_SITE_VERIFICATION` | Bing Webmaster Tools (`msvalidate.01`) verification token | Cloudflare Build Env & `.env` |

After verifying your site in Google Search Console and Bing Webmaster Tools, submit your XML sitemap at:
`https://rooh-diary.tamannapaul99.workers.dev/sitemap.xml`

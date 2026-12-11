# BizBoost SA™ — IONOS Deployment Guide

## Prerequisites
- Node.js 18+ installed locally
- IONOS hosting account (Shared Hosting or VPS)
- Supabase project (optional — app works without it, forms fall back to mailto)

---

## Step 1: Configure Environment

```bash
cp .env.example .env
```

Edit `.env` and add your Supabase credentials (or leave as-is for mailto fallback):

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

---

## Step 2: Install & Build

```bash
npm install
npm run build
```

This creates a `dist/` folder with the production-ready static site.

---

## Step 3: Set Up Supabase (Optional)

1. Create a free project at [supabase.com](https://supabase.com)
2. Go to the **SQL Editor** and paste the contents of `supabase/schema.sql`
3. Run the SQL to create all tables and security policies
4. Copy your **Project URL** and **Anon Key** from Settings → API into `.env`
5. Rebuild: `npm run build`

---

## Step 4: Deploy to IONOS

### Option A: IONOS Shared Hosting (FTP Upload)

1. Log in to your IONOS Control Panel
2. Navigate to **Hosting → Manage → File Manager** (or use an FTP client like FileZilla)
3. Connect via FTP:
   - Host: your IONOS FTP host (found in Control Panel)
   - Username: your IONOS FTP username
   - Password: your IONOS FTP password
4. Upload the **entire contents** of the `dist/` folder to your web root (`/htdocs/` or `public_html/`)
5. Upload the `.htaccess` file (see below) to handle SPA routing

### .htaccess for React Router (upload to web root)

```apache
Options -MultiViews
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^ index.html [QSA,L]
```

### Option B: IONOS VPS / Deploy Now

1. Push your code to a GitHub repository
2. In IONOS Deploy Now, connect your GitHub repo
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Add environment variables in the IONOS Deploy Now settings panel

---

## Step 5: Custom Domain

1. In IONOS Control Panel → **Domains & SSL**
2. Point your domain to your IONOS hosting
3. Enable **SSL certificate** (free Let's Encrypt available)

---

## Admin Access

1. Visit `yourdomain.com/login`
2. Sign in with an email/password you've created in Supabase Auth
3. To create an admin user: Supabase Dashboard → Authentication → Users → Invite user

---

## Local Development

```bash
npm install
npm run dev
# App runs at http://localhost:5173
```

---

## Project Structure

```
bizboost-sa/
├── public/
│   ├── bizboost-logo.jpeg
│   └── cammy.jpeg
├── src/
│   ├── components/Layout/   # Navbar, Footer, Layout
│   ├── data/communities.js  # Static community data
│   ├── lib/supabase.js      # Supabase client
│   └── pages/               # All page components
├── supabase/schema.sql       # Database schema
├── .env.example             # Environment template
└── vite.config.js           # Build config
```

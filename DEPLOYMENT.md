# Deployment Guide

This guide is for whoever is responsible for deploying Campaign Copilot to production. The app has two parts that need to be deployed separately: the **React frontend** and the **FastAPI backend**. You can use any hosting platform you prefer for each — this guide covers what must be configured regardless of where you deploy.

> ⚠️ **Both steps below are required.** If either is skipped, the live app will break — either the frontend won't reach the backend, or Telegram features will fail silently.

---

## 1. Backend — Set Environment Secrets

The backend reads API keys from environment variables (never from committed files — the `.env` file is gitignored). Whatever platform you deploy the backend to, you must add the following keys as environment variables or secrets in that platform's settings panel.

| Variable Name | Where to get it |
|---|---|
| `GEMINI_API_KEY` | [Google AI Studio](https://aistudio.google.com/) |
| `HF_API_KEY` | [Hugging Face tokens](https://huggingface.co/settings/tokens) |
| `GROQ_API_KEY` | [Groq Console](https://console.groq.com/keys) |
| `TELEGRAM_BOT_TOKEN` | From @BotFather on Telegram — see [API_SETUP_GUIDE.md](./API_SETUP_GUIDE.md) Section 4 |

**Where to add them depending on your platform:**

- **Hugging Face Spaces** → Space → Settings → Variables and Secrets → New Secret
- **Railway** → Project → Variables tab → Add Variable
- **Render** → Service → Environment → Add Environment Variable
- **Fly.io** → run `fly secrets set KEY=value` in your terminal
- **AWS / GCP / Azure** → use that platform's secrets manager or environment config panel
- Any other platform — look for "Environment Variables" or "Secrets" in the settings

> **Note on `TELEGRAM_BOT_TOKEN`:** This key was introduced in the `feature/telegram-preview` branch. If you are deploying this branch for the first time, make sure this secret is added **before** the backend goes live — the Telegram endpoints will fail without it.

---

## 2. Frontend — Deploy and Set the Backend URL

### Step 1 — Connect your repo to a hosting platform

If you are deploying the frontend for the first time, you need to connect this GitHub repository to your chosen hosting platform. Using Vercel as an example:

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click **Add New Project**
3. Import this GitHub repository
4. When asked for the **Root Directory**, set it to `frontend` (since the React app lives inside the `frontend/` folder, not the repo root)
5. Leave the build settings as default — Vercel will detect Vite automatically
6. Click **Deploy**

Vercel will build the app and give you a live URL that looks like `https://your-project-name.vercel.app`. **This is your frontend link** — share this with your team or use it as the live demo URL.

> The same principle applies to other platforms: Netlify, Cloudflare Pages, etc. all ask you to connect a repo and specify the root directory (`frontend`) and build command (`npm run build`), then give you a generated URL.

### Step 2 — Set the backend URL

The frontend uses a variable called `VITE_API_URL` to know where to send API requests. Without it, the app falls back to `http://localhost:8000` which only works on a local machine and will do nothing in production.

Set the following environment variable wherever you deployed the frontend, replacing the value with your own live backend URL:

```
VITE_API_URL = https://your-backend-url-here
```

Your backend URL is whatever public address your backend deployment gives you. For example:
- Hugging Face Spaces → `https://YOUR_USERNAME-YOUR_SPACE_NAME.hf.space`
- Railway → something like `https://your-app.up.railway.app`
- Render → something like `https://your-app.onrender.com`

**Where to add it depending on your platform:**

- **Vercel** → Project → Settings → Environment Variables → Add → set for Production, Preview, and Development. Then go to Deployments → three dots on the latest → **Redeploy** to apply it.
- **Netlify** → Site → Site Configuration → Environment Variables → Add Variable
- **Cloudflare Pages** → Project → Settings → Environment Variables
- **GitHub Pages** — environment variables are not natively supported; you would need to bake the value into the build via a GitHub Actions secret and pass it as a build argument
- Any other platform — look for "Environment Variables" in the build or deployment settings

---

## 3. After Deployment — Quick Sanity Check

Once both are deployed and configured, verify everything is working:

1. Open your live frontend URL
2. Fill in a campaign and click **Generate Campaign** — if copy and an image appear, the frontend is successfully reaching the backend
3. Click **Preview on Telegram** and enter your Chat ID — if messages arrive on your phone, the full stack including secrets is wired up correctly

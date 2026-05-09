# API Setup Guide

Campaign Copilot leverages cutting-edge external AI models to function. In order for the application to work, you must generate three free API access tokens and place them in your `.env` file.

Follow these step-by-step instructions to get your keys.

---

## 1. Google Gemini API (Strategic & Multimodal Analysis)
We utilise Google's Gemini 2.5 Flash model as our primary multimodal engine. It orchestrates the master marketing copy while simultaneously analysing Brand Voice PDFs and Aesthetic references to ensure total creative alignment.

1. Navigate to **[Google AI Studio](https://aistudio.google.com/)**.
2. Sign in with your Google Workspace or standard Google account.
3. On the left sidebar, click **"Get API key"**.
4. Click the **"Create API key"** button.
5. In the modal, click "Create API key in a new project" (unless you have a pre-existing Google Cloud Project you wish to use).
6. Copy the generated key.
7. Paste it into your `.env` file under `GEMINI_API_KEY`.

---

## 2. Groq API (High-Speed Data Summarization)
We use Groq's integration of the Meta Llama 4 Scout 17B model to analyze the mathematical clusters and rapidly synthesize "Persona Names" during the Step 1: Strategy & Audience Intelligence workflow.

1. Navigate to the **[Groq Cloud Console](https://console.groq.com/keys)**.
2. Sign in or create a developer account.
3. In the left-hand menu, navigate to the **"API Keys"** section.
4. Click the **"Create API Key"** button located in the top right.
5. Give your key a recognizable name (e.g., `campaign-copilot-local`).
6. Copy the generated key immediately—you will not be able to see it again!
7. Paste it into your `.env` file under `GROQ_API_KEY`.

---

## 3. Hugging Face API (Image Generation)
We utilize Hugging Face's serverless Inference API to instantly access the high-quality FLUX image generation models.

1. Navigate to **[Hugging Face settings/tokens](https://huggingface.co/settings/tokens)**.
2. Create an account or log in if you already have one.
3. On the tokens page, click the **"New token"** button or **"Create new token"**.
4. Set the Type to **"Read"**.
5. Give your token a name (e.g., `Copilot Flux Access`).
6. Click **"Create Token"** (or "Generate").
7. Copy the key (it usually starts with `hf_`).
8. Paste it into your `.env` file under `HF_API_KEY`.

---

## 4. Telegram Bot (Campaign Preview)

The Telegram integration powers the omnichannel delivery of your generated campaigns, sending previews directly to your phone for approval before rollout.

You can set up your own private bot to receive these messages — it takes under 2 minutes.

### Step 1 — Create your bot

1. Open Telegram on your phone or desktop.
2. Search for **@BotFather** and open the chat.
3. Send the command `/newbot`.
4. When prompted, give your bot a **name** (e.g., `Campaign Copilot`).
5. When prompted, give your bot a **username** — it must end in `bot` (e.g., `my_campaign_copilot_bot`).
6. BotFather will reply with a **token** that looks like this:
   ```
   123456789:AAHg4fbXo8EEgw4EPoZJKzzh_xfITXzwb68
   ```
7. Copy that token and paste it into your `backend/.env` file under `TELEGRAM_BOT_TOKEN`.

### Step 2 — Activate your bot

Before the bot can send you messages, you must start a conversation with it first (Telegram blocks bots from messaging users who haven't initiated contact).

1. In Telegram, search for your bot by its username (e.g., `@my_campaign_copilot_bot`).
2. Open the chat and tap **Start** or send `/start`.

### Step 3 — Find your Chat ID

The app needs your personal Chat ID to know where to deliver the preview. To find it:

1. In Telegram, search for **@userinfobot**.
2. Open the chat and tap **Start** or send `/start`.
3. It will immediately reply with your numeric Chat ID (e.g., `123456789`).
4. Copy that number — you will paste it into the app when you click **Preview on Telegram**.

### Step 4 — Add to your environment files

Open `backend/.env` and add your bot token, and open `frontend/.env` to define your bot's name so the UI can display it dynamically:

**`backend/.env`**:
```env
TELEGRAM_BOT_TOKEN=your_bot_token_here
```

**`frontend/.env`**:
```env
VITE_TELEGRAM_BOT_NAME=@your_bot_username_here
```

> **Deploying to Hugging Face Spaces?** Do not put the token directly in any committed file. Instead, go to your Space → **Settings → Secrets** and add `TELEGRAM_BOT_TOKEN` there. The backend will read it automatically at runtime.

---

## ⚠️ Critical Security Warning ⚠️

**NEVER commit your `.env` file to version control (e.g., GitHub, GitLab).**

Doing so will expose your private API keys to the public internet, potentially leading to unauthorized usage, data breaches, and large billing charges if you upgrade to paid tiers.

Before pushing any code, double-check that `.env` is explicitly listed inside your `.gitignore` file. If you are sharing the codebase with another developer, share this guide with them so they can generate their own unique, secure keys. See [SETUP.md](./SETUP.md) for the full local setup walkthrough.

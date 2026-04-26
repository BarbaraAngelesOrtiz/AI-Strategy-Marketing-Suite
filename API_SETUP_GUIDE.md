# API Setup Guide

Campaign Copilot leverages cutting-edge external AI models to function. In order for the application to work, you must generate three free API access tokens and place them in your `.env` file.

Follow these step-by-step instructions to get your keys.

---

## 1. Google Gemini API (Marketing Copy Generation)
We utilize Google's Gemini 2.5 Flash model to orchestrate the master marketing copy because of its fast inference speeds and large context window.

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

## ⚠️ Critical Security Warning ⚠️

**NEVER commit your `.env` file to version control (e.g., GitHub, GitLab).**

Doing so will expose your private API keys to the public internet, potentially leading to unauthorized usage, data breaches, and large billing charges if you upgrade to paid tiers.

Before pushing any code, double-check that `.env` is explicitly listed inside your `.gitignore` file. If you are sharing the codebase with another developer, share this guide with them so they can generate their own unique, secure keys.

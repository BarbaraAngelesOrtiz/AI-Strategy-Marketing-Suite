# Local Setup Guide

Welcome to Campaign Copilot! Follow this foolproof guide to get the complete stack up and running on your local machine using our distinct frontend and backend directories.

## Prerequisites

Before starting, ensure you have the following installed on your system:
*   **Git**: For version control.
*   **Node.js**: Ensure you have Node.js installed (v18+ recommended) to run the Vite frontend.
*   **Python**: Ensure you have Python installed (3.9+ recommended, 3.12 works perfectly) to run the FastAPI backend.

## 1. Environment Variables

We rely on four external APIs. You must seamlessly connect these across our two-file environment setup.

**Backend Environment (`backend/.env`):**
Create a new file named `.env` inside the `backend/` directory and configure the following keys. Verify with [API Setup Guide](./API_SETUP_GUIDE.md) for step-by-step instructions on obtaining each one:

```env
# Google AI Studio
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-2.5-flash

# Hugging Face (Image Generation)
HF_API_KEY=your_huggingface_api_key_here
FLUX_MODEL=black-forest-labs/FLUX.1-schnell

# Groq Cloud (Fast Llama Inference)
GROQ_API_KEY=your_groq_api_key_here
GROQ_MODEL=meta-llama/llama-4-scout-17b-16e-instruct

# Telegram Bot (Campaign Preview & Pulse Monitor Alerts)
# See API_SETUP_GUIDE.md → Section 4 for how to create your own bot via @BotFather
TELEGRAM_BOT_TOKEN=your_telegram_bot_token_here
```

**Frontend Environment (`frontend/.env`):**
Create a new file named `.env` inside the `frontend/` directory to explicitly link your frontend to your local backend server and configure your Telegram bot name:

```env
VITE_API_URL=http://localhost:8000
VITE_TELEGRAM_BOT_NAME=@your_bot_username_here
```

## 2. Backend Setup (Terminal 1)

The backend is built with FastAPI and handles the heavy AI orchestration.

Open a terminal window and run the following commands sequentially:

**1. Navigate to the backend folder:**
```bash
cd backend
```

**2. Create a virtual environment:**
*For Windows (Python 3.12):*
```bash
py -3.12 -m venv venv
```
*For Mac/Linux:*
```bash
python3 -m venv venv
```

**3. Activate the virtual environment:**
*For Windows:*
*(If you encounter activation errors, you can fix them by running `Set-ExecutionPolicy Unrestricted -Scope CurrentUser` natively in PowerShell first).*
```bash
venv\Scripts\activate
```

*For Mac/Linux:*
```bash
source venv/bin/activate
```

**4. Install python dependencies:**
```bash
pip install -r requirements.txt
```

**5. Launch the FastAPI server:**
```bash
uvicorn main:app --reload
```
*The backend server should now be running in Terminal 1 at `http://localhost:8000`.*

---

## 3. Frontend Setup (Terminal 2)

The frontend is a React application built intelligently with Vite.

Open a **separate, second** terminal window, ensuring you start from the project root:

**1. Navigate to the frontend folder:**
```bash
cd frontend
```

**2. Install Node modules:**
```bash
npm install
```

**3. Start the development server:**
```bash
npm run dev
```

*The Vite server will start and typically run at `http://localhost:5173`. Click the link in your terminal to open Campaign Copilot in your browser!*

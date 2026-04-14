# Local Setup Guide

Welcome to Campaign Copilot! Follow this foolproof guide to get the complete stack up and running on your local machine.

## Prerequisites

Before starting, ensure you have the following installed on your system:
*   **Git**: For version control.
*   **Node.js**: Ensure you have Node.js installed (v18+ recommended) to run the Vite frontend.
*   **Python**: Ensure you have Python installed (3.9+ recommended) to run the FastAPI backend.

## 1. Environment Variables

We rely on three external AI APIs. You must securely store these in an environment file.

Create a new file named `.env` in the **root** of the project directory (`campaign_copilot/`) and copy the template below. 

To obtain your actual keys, please refer to the [API Setup Guide](./API_SETUP_GUIDE.md).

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
```

## 2. Backend Setup (Terminal 1)

The backend is built with FastAPI and runs the complex AI orchestration.

Open a new terminal window and run the following exact commands in order:

**1. Navigate to the backend folder:**
```bash
cd backend
```

**2. Create a virtual environment:**
```bash
python -m venv venv
```

**3. Activate the virtual environment:**

*For Windows:*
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
*The backend server should now be running at `http://localhost:8000`.*

---

## 3. Frontend Setup (Terminal 2)

The frontend is a React application built with Vite.

Open a **second** terminal window and run the following exact commands in order:

**1. Navigate to the frontend (root) folder:**
```bash
# Assuming you start in the campaign_copilot root folder
# If you are still in the backend folder from the previous step, run: cd ..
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

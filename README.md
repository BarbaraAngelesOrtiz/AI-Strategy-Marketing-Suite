# Campaign Copilot

**Campaign Copilot** is a next-generation multimodal AI marketing suite designed to unify creative content generation and data-driven behavioral targeting into a single platform.

By blending the power of advanced language models and image generation with robust data analysis, Campaign Copilot empowers marketers to craft hyper-personalized, high-converting ad copy and stunning visual assets in seconds.

## Key Features

The platform features a single-screen, dynamic Campaign Builder wizard:

1. **Step 1: Strategy & Audience Intelligence**
   - Acts as an intelligent Growth Strategist.
   - Accepts raw behavioral CSV data to dynamically cluster and identify user segments.
   - Transforms complex mathematical groupings into unique, targeted "AI Personas."
2. **Step 2: Creative Execution**
   - Tailored for high-conversion visual ad generation (e.g., social media posts, email headers, posters).
   - Generates hyper-personalized marketing copy customized to the exact behavioral traits of a specific persona segment.
   - Dynamically leverages AI to write compelling copy based on a selected brand tone, strategic goal, and visual aesthetics.
   - Outputs highly detailed image generation prompts that automatically trigger visual asset creation.
3. **Telegram Campaign Preview**
   - Sends the generated campaign copy and visual creative directly to the manager's Telegram for mobile review and approval before rollout.
   - Real-time Chat ID verification — confirms the bot can reach the recipient before sending, catching invalid IDs immediately.
   - Smart error handling classifies failures (invalid ID, no internet, bot not configured) and surfaces the right recovery action.
   - Each team member sets up their own private Telegram bot in under 2 minutes — see [API_SETUP_GUIDE.md](./API_SETUP_GUIDE.md) Section 4.

## Tech Stack

The project utilizes a modern, split-architecture full-stack design separated into distinct `/frontend` and `/backend` directories:

**Frontend (inside `/frontend`)**
*   **React 18** & **Vite**
*   **TypeScript** for robust typing.
*   **Tailwind CSS** & **Lucide React** for modern, responsive glassmorphic UI design.
*   **Recharts** for intuitive data visualization.
*   **html2canvas** for precise front-end text compositing, eliminating AI-generated text gibberish on creative assets.

**Backend (inside `/backend`)**
*   **FastAPI** for high-performance, asynchronous REST API endpoints.
*   **SQLModel / SQLite** (`campaigns.db`) for lightweight, structured campaign storage.
*   **Python AI Stack:**
    *   **Google Gemini SDK:** Core marketing copy generation (Gemini 2.5 Flash).
    *   **Groq (Meta Llama 4 Scout 17B):** Data analysis, identifying behavioral clusters from CSV, and generating persona descriptions.
    *   **Hugging Face (FLUX.1-schnell):** High-quality text-to-image generation for campaign assets.
*   **Data Science Stack:** **Pandas**, **Scikit-learn** (KMeans/Silhouette Analysis), **Matplotlib/Seaborn** for behavioral clustering and PCA mapping.
*   **httpx:** Async HTTP client powering the Telegram Bot API integration for campaign preview delivery.

**Deployment & CI/CD**
*   **Vercel:** Edge-network hosting for the React frontend with continuous integration.
*   **Hugging Face Spaces (Docker):** Cloud container hosting for the FastAPI backend, deployed via the built-in `backend/Dockerfile`.
*   **GitHub Actions / Native CI/CD:** Automated deployment pipelines ensure that pushing to the `main` branch updates both the Vercel frontend and Hugging Face Spaces backend simultaneously.

## Architecture Overview

1. The React/Vite **Frontend** gathers user inputs (product details, tone guides, visual references, and raw CSV data) and manages the complex UI states through a streamlined Campaign Builder wizard.
2. It sends JSON payloads via REST to the **FastAPI Backend**.
3. The Backend dynamically routes the request:
   - If raw data is provided, it processes optimal behavioral clusters via **Scikit-learn** and queries **Groq's Meta Llama 4 Scout 17B model** to establish human-readable identities.
   - It orchestrates a master prompt combining user constraints, data insights, and strict format rules, sending it to the **Google Gemini API** (Gemini 2.5 Flash).
   - If visual generation is requested, the backend parses the Gemini output for a strict image prompt and invokes the **Hugging Face Inference Client** to generate an image via FLUX.1-schnell.
4. The backend securely saves the campaign to the local **SQLite database** and returns the enriched data, generated copy, and a base FLUX image to the frontend.
5. The **React Compositing Engine** uses `html2canvas` to overlay crisp, accurate Typography directly onto the FLUX background, allowing users to download a flawless, gibberish-free final image.

## Cloud Deployment & CI/CD

Campaign Copilot utilizes a fully automated, split-architecture deployment pipeline:

1.  **Frontend (Vercel):** The React application is deployed on Vercel. Pushes to the GitHub `main` branch automatically trigger a new Vite build. The frontend uses a dynamic environment variable (`VITE_API_URL`) to seamlessly route requests to the live backend.
2.  **Backend (Hugging Face Spaces):** The FastAPI server is containerized using Docker and hosted on Hugging Face Spaces. The repository utilizes the `backend/Dockerfile` to build the Python backend automatically upon every GitHub push.
3.  **CORS & Security:** The backend explicitly whitelists the frontend URL via FastAPI's CORSMiddleware, ensuring secure cross-origin resource sharing.

## Getting Started

**Live Demo:** [https://campaign-copilot-rho.vercel.app/]

Ready to run this locally? Head over to [SETUP.md](./SETUP.md) for detailed instructions on starting the local development environment, and make sure to read the [API_SETUP_GUIDE.md](./API_SETUP_GUIDE.md) to obtain the required free access tokens for the AI models.

**Deploying to production?** See [DEPLOYMENT.md](./DEPLOYMENT.md) for the exact steps to configure Vercel environment variables and Hugging Face Spaces secrets. Both must be set before merging to `main`.
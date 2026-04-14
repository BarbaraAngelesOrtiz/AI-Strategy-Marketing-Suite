# Campaign Copilot

**Campaign Copilot** is a next-generation multimodal AI marketing suite designed to unify creative content generation and data-driven behavioral targeting into a single platform.

By blending the power of advanced language models and image generation with robust data analysis, Campaign Copilot empowers marketers to craft hyper-personalized, high-converting ad copy and stunning visual assets in seconds.

## Key Features

The platform is split into two specialized modules:

1. **Spark Studio (Creative Focus)**
   - Tailored for high-conversion visual ad generation (e.g., social media posts, email headers, posters).
   - Dynamically leverages AI to write compelling copy based on a selected brand tone, strategic goal, and visual aesthetics.
   - Outputs highly detailed image generation prompts that automatically trigger visual asset creation.
2. **Persona Pilot (Data-Driven Focus)**
   - Acts as an intelligent Growth Strategist.
   - Accepts raw behavioral CSV data to dynamically cluster and identify user segments.
   - Transforms complex mathematical groupings into unique, targeted "AI Personas."
   - Generates hyper-personalized marketing copy customized to the exact behavioral traits of a specific persona segment.

## Tech Stack

The project utilizes a modern, split-architecture full-stack design:

**Frontend**
*   **React 18** & **Vite**
*   **TypeScript** for robust typing.
*   **Tailwind CSS** & **Lucide React** for modern, responsive glassmorphic UI design.
*   **Recharts** for intuitive data visualization.

**Backend**
*   **FastAPI** for high-performance, asynchronous REST API endpoints.
*   **SQLModel / SQLite** (`campaigns.db`) for lightweight, structured campaign storage.
*   **Python AI Stack:**
    *   **Google Gemini SDK:** Core copy generation.
    *   **Groq (Llama 4):** Lightning-fast data summarization and persona naming.
    *   **Hugging Face (FLUX.1):** High-quality text-to-image generation.
*   **Data Science Stack:** **Pandas**, **Scikit-learn** (KMeans/Silhouette Analysis), **Matplotlib/Seaborn** for behavioral clustering and PCA mapping.

## Architecture Overview

1. The React/Vite **Frontend** gathers user inputs (product details, tone guides, visual references, and raw CSV data) and manages the complex UI states for the dual modules.
2. It sends JSON payloads via REST to the **FastAPI Backend**.
3. The Backend dynamically routes the request:
   - If raw data is provided, it processes optimal behavioral clusters via **Scikit-learn** and queries **Groq's Llama model** to establish human-readable identities.
   - It orchestrates a master prompt combining user constraints, data insights, and strict format rules, sending it to the **Google Gemini API**.
   - If visual generation is requested, the backend parses the Gemini output for a strict image prompt and invokes the **Hugging Face Inference Client** to generate an image via FLUX.1.
4. The backend securely saves the campaign to the local **SQLite database** and returns the enriched data, generated copy, and base64-encoded image back to the frontend for display.

## Getting Started

Ready to launch? Head over to [SETUP.md](./SETUP.md) for detailed instructions on starting the local development environment, and make sure to read the [API_SETUP_GUIDE.md](./API_SETUP_GUIDE.md) to obtain the required free access tokens for the AI models.

# Campaign Copilot

**Campaign Copilot** is a next-generation multimodal AI marketing suite designed to unify creative content generation and data-driven behavioral targeting into a single platform.

By blending the power of advanced language models and image generation with robust data analysis, Campaign Copilot empowers marketers to craft hyper-personalised, high-converting ad copy and stunning visual assets in seconds.

## Key Features

The platform features a single-screen, dynamic Campaign Builder wizard designed for total creative control:

1. **Multimodal Campaign Builder**
   - **Creative Execution:** Tailored for high-conversion visual ad generation (e.g., social media posts, email headers, posters).
   - **Multimodal Brand Logic:** Dynamically leverages Native Multimodal AI (Gemini 2.5 Flash) to analyse uploaded Brand Voice PDFs and Aesthetic references, ensuring total brand alignment.
   - **Hero Typography:** Outputs highly detailed visual assets with pixel-perfect React DOM text compositing, eliminating AI-generated text gibberish.
   - **Distribution Intelligence:** Generates hyper-personalised marketing copy customised to specific distribution channels (LinkedIn, Socials, SMS).
2. **Strategy & Audience Intelligence (Optional Layer)**
   - **Data-Driven Personas:** Accepts raw behavioral CSV data to dynamically cluster and identify user segments using unsupervised learning.
   - **Strategic Insights:** Transforms complex mathematical groupings into unique, targeted "AI Personas" that guide the creative engine.
3. **Data Insights Dashboard**
   - A dedicated analytical view to dive deep into discovered customer segments.
   - Dynamically adapts its visualizations based on the uploaded CSV dataset.
   - Features robust EDA visualisations like K-Means distribution and PCA feature significance.
4. **Telegram Campaign Preview**
   - Sends the generated campaign copy and visual creative directly to the manager's Telegram for mobile review and approval before rollout.
   - Real-time Chat ID verification — confirms the bot can reach the recipient before sending, catching invalid IDs immediately.
   - Smart error handling classifies failures (invalid ID, no internet, bot not configured) and surfaces the right recovery action.
   - You can easily set up your own private Telegram bot in under 2 minutes to receive these updates — see [API_SETUP_GUIDE.md](./API_SETUP_GUIDE.md) Section 4.

## Engineering Highlights

To achieve this unification, we tackled four major technical hurdles:

1. **The Grand Consolidation:** We tore down the silos between data science and creative generation, architecting a unified, single-screen Campaign Builder that fuses data upload, unsupervised clustering, and generative asset creation into one fluid workflow.
2. **Data Generalisation Engine:** We engineered the backend to be highly adaptable, aggressively testing it across distinct datasets (Mental Health & Retail RFM). The dynamic Insights Dashboard seamlessly adapts its visualisations and segmentation models to fit whatever dataset is uploaded.
3. **Asynchronous UI Compositing:** Image generation models (like FLUX) struggle with typography. We engineered an asynchronous compositing pipeline using a custom `html2canvas` engine to mathematically flatten crisp, pixel-perfect React DOM text over the AI-generated image before final export.
4. **Multimodal AI Orchestration:** We architected a router that delegates tasks to specialised models: Groq Llama 4 Scout for sub-second behavioural clustering, Gemini 2.5 Flash as a unified 'Native Multimodal' brain for linguistic and visual analysis, and FLUX for imagery.

## Tech Stack

The project utilises a modern, split-architecture full-stack design separated into distinct `/frontend` and `/backend` directories:

**Frontend (inside `/frontend`)**
*   **React 18** & **Vite**
*   **TypeScript** for robust typing.
*   **Tailwind CSS** & **Lucide React** for modern, responsive glassmorphic UI design.
*   **Recharts** for intuitive data visualisation.
*   **html2canvas** for precise front-end text compositing, eliminating AI-generated text gibberish on creative assets.

**Backend (inside `/backend`)**
*   **FastAPI** for high-performance, asynchronous REST API endpoints.
*   **SQLModel / SQLite** (`campaigns.db`) for lightweight, structured campaign storage.
*   **Python AI Stack:**
    *   **Google Gemini SDK:** Native Multimodal engine for Brand Voice analysis and Copy generation (Gemini 2.5 Flash).
    *   **Groq (Meta Llama 4 Scout 17B):** Data analysis, identifying behavioral clusters from CSV, and generating persona descriptions.
    *   **Hugging Face (FLUX.1-schnell):** High-quality text-to-image generation for campaign assets.
*   **Data Science Stack:** **Pandas**, **Scikit-learn** (KMeans/Silhouette Analysis), **Matplotlib/Seaborn** for behavioral clustering and PCA mapping.
*   **httpx:** Async HTTP client powering the Telegram Bot API integration for campaign preview delivery.

**Deployment & CI/CD**
*   **Vercel:** Edge-network hosting for the React frontend with continuous integration.
*   **Hugging Face Spaces (Docker):** Cloud container hosting for the FastAPI backend, deployed via the built-in `backend/Dockerfile`.
*   **GitHub Actions / Native CI/CD:** Automated deployment pipelines ensure that pushing to the `main` branch updates both the Vercel frontend and Hugging Face Spaces backend simultaneously.

---

## Repository Structure

```bash
.
├── backend/                        # FastAPI Service (Python)
│   ├── main.py                     # AI Orchestrator & API Routing
│   ├── models.py                   # Data schemas & API response models
│   ├── utils.py                    # AI prompting & Image processing logic
│   └── Dockerfile                  # Containerization for Hugging Face Spaces
│
├── data-science/                   # Predictive Engine & Analytics Research
│   ├── mental_health_analytics/    # Wellbeing Predictive Engine (Logistic Regression)
│   │   ├── src/                    # Cleaning, feature engineering & model logic
│   │   ├── notebooks/              # Exploratory Data Analysis (EDA)
│   │   ├── data/raw/               # Original survey data
│   │   └── README.md               # Data Science project documentation
│   └── retail_analytics/           # Audience Persona Engine (K-Means Clustering)
│       ├── notebooks/              # RFM Analysis & Silhouette scoring
│       ├── data/raw/               # Raw transactional dataset
│       └── README.md               # Data Science project documentation
│
├── frontend/                       # React TypeScript Application (Vite)
│   ├── src/
│   │   ├── constants/              # Model definitions, weights & logic constants 
│   │   ├── components/
│   │   │   ├── CampaignBuilder.tsx       # Marketing & Creative wizard
│   │   │   ├── MentalHealthDashboard.tsx # Data Insights UI for Mental Health
│   │   │   ├── RetailDashboard.tsx       # Data Insights UI for Retail RFM
│   │   │   └── Showcase.tsx              # Project architecture & Pitch Deck
│   │   ├── App.tsx                 # Main application & routing shell
│   │   ├── index.css               # Global styles & Tailwind injections
│   │   └── main.tsx                # Frontend entry point
│   ├── index.html                  # HTML entry point
│   └── public/                     # Sample datasets for live demos
│
├── API_SETUP_GUIDE.md              # Documentation for AI access tokens
├── SETUP.md                        # Local installation guide
└── README.md                       # Main project documentation
```

---

## Architecture Overview

1. The React/Vite **Frontend** gathers user inputs (product details, tone guides, visual references, and raw CSV data) and manages the complex UI states through a streamlined Campaign Builder wizard.
2. It sends JSON payloads via REST to the **FastAPI Backend**.
3. The Backend dynamically routes the request:
   - If raw data is provided, it processes optimal behavioral clusters via **Scikit-learn** and queries **Groq's Meta Llama 4 Scout 17B model** to establish human-readable identities.
   - It orchestrates a master multimodal prompt combining user constraints, data insights, and raw Brand Voice/Aesthetic references, sending it to **Gemini 2.5 Flash**.
   - If visual generation is requested, the backend parses the Gemini output for a strict image prompt and invokes the **Hugging Face Inference Client** to generate an image via FLUX.1-schnell.
4. The backend securely saves the campaign to the local **SQLite database** and returns the enriched data, generated copy, and a base FLUX image to the frontend.
5. The **React Compositing Engine** uses `html2canvas` to overlay crisp, accurate Typography directly onto the FLUX background, allowing users to download a flawless, gibberish-free final image.

## Cloud Deployment & CI/CD

Campaign Copilot utilises a fully automated, split-architecture deployment pipeline:

1.  **Frontend (Vercel):** The React application is deployed on Vercel. Pushes to the GitHub `main` branch automatically trigger a new Vite build. The frontend uses a dynamic environment variable (`VITE_API_URL`) to seamlessly route requests to the live backend.
2.  **Backend (Hugging Face Spaces):** The FastAPI server is containerised using Docker and hosted on Hugging Face Spaces. The repository utilises the `backend/Dockerfile` to build the Python backend automatically upon every GitHub push.
3.  **CORS & Security:** The backend explicitly whitelists the frontend URL via FastAPI's CORSMiddleware, ensuring secure cross-origin resource sharing.

## Testing the Platform with Sample Datasets

Campaign Copilot's CSV upload feature lets you test the full data science pipeline — audience clustering, persona generation, and insights dashboard — using real datasets.

The `data-science/` folder contains two ready-to-use data pipelines. To generate the processed CSVs for upload:

**Option 1 — Mental Health & Wellbeing Dataset:**
1. Navigate to `data-science/mental_health_analytics/`
2. Install dependencies: `pip install -r requirements.txt`
3. Open and run all cells in `notebooks/main.ipynb`
4. The cleaned, feature-engineered output will be saved into `data/processed/mental_health_features.csv`
5. Upload that CSV directly to the Campaign Builder's CSV upload field

**Option 2 — Retail RFM Dataset:**
1. Navigate to `data-science/retail_analytics/`
2. Open and run all cells in `notebooks/01_retail_cleaning_eda.ipynb`
3. The RFM-engineered output (`retail_sales_data.csv`) will be saved into `data/processed/retail_sales_data.csv`
4. Upload that CSV directly to the Campaign Builder's CSV upload field

> **Note:** The raw input files (`data/raw/`) are already included in the repository. You only need to run the notebooks to generate the processed outputs.

---

## Getting Started & Pitch Deck

**Live Demo & Showcase:** [https://campaign-copilot-rho.vercel.app/]
*(The platform's landing page serves as an interactive "Demo Day" presentation, detailing the architecture, engineering highlights, and business impact before entering the actual Campaign Builder app.)*

Ready to run this locally? Head over to [SETUP.md](./SETUP.md) for detailed instructions on starting the local development environment, and make sure to read the [API_SETUP_GUIDE.md](./API_SETUP_GUIDE.md) to obtain the required free access tokens for the AI models.

**Deploying to production?** See [DEPLOYMENT.md](./DEPLOYMENT.md) for the exact steps to configure Vercel environment variables and Hugging Face Spaces secrets. 

---

## Business Impact

**Campaign Copilot** transcends content generation by addressing both operational efficiency and data-driven marketing:

| Impact Pillar | Strategic Benefit |
| :--- | :--- |
| **Cost Efficiency** | Shrinks the campaign creation pipeline from weeks to **45 seconds**, drastically reducing computational costs and manual labor. |
| **Democratization** | Enables everyone—from solo entrepreneurs to enterprise teams—to generate professional-grade assets regardless of technical or design skill levels. |
| **Data-Driven ROI** | By dynamically discovering latent customer clusters through unsupervised learning, organizations can proactively optimize ad spend based on deep data insights. |
| **Omnichannel Agility** | The **Telegram Bot** integration allows for instant remote review and approval, significantly accelerating the time-to-market for new campaigns. |

---

## Final Reflection

The development of this project was driven by a critical observation: marketing strategy and creative execution are fundamentally disconnected. 

While we originally conceived these as separate tools—one for data science and one for creative generation, we realized that true innovation lies in **unification**. **Campaign Copilot** does not just generate random ad copy; it bridges the gap by routing deep, actionable data insights straight into the creative engine. We have demonstrated that AI should not replace human intuition, but rather provide the analytical data backbone necessary for highly-targeted human creativity to flourish.

---

## Next Steps (Roadmap v2.0)

The future of the platform focuses on deeper analytical depth and enterprise-grade scalability:

*   **Telegram Pulse Alerts**: Automated anomaly detection that sends immediate push notifications to managers on Telegram when newly uploaded datasets reveal significant statistical shifts in behavioral clusters.
*   **Predictive ROI Sandbox**: A simulation environment where marketers can input hypothetical ad spend and use historical campaign cluster data to predict conversion rates and revenue before launching.
*   **A/B Testing Studio**: A native engine to automatically generate multi-variant matrices for every audience segment directly within the platform.
*   **Closed-Loop Feedback**: Integration of real-time ad performance data to allow the AI to learn and self-correct creative styles based on actual market response.

---

## Acknowledgments

**Women in AI (WAI)** <img src="https://media.licdn.com/dms/image/v2/C4D0BAQFFCaD5NW6PQA/company-logo_200_200/company-logo_200_200/0/1630517132012/women_in_ai_ireland_logo?e=1779321600&v=beta&t=JueKc80ux-wd23QPPmkR-X5dl2NTN1EJM5YVPgbSuDs" width="60" style="vertical-align: middle; margin-left: 10px;">

**Mentor:** Meghana Rathi

---

## Authors

| **Sheetal Padmanabhan** | **Barbara Ortiz** | **Fatimah Ujunwa** |
|:---:|:---:|:---:|
| <img src="https://avatars.githubusercontent.com/u/168932785?v=4" width="120"><br>Backend and GenAI Developer <br>[LinkedIn](https://www.linkedin.com/in/sheetalpadmanabhan/)<br>[GitHub](https://github.com/sheetalp97) | <img src="https://github.com/user-attachments/assets/5b09823d-e7eb-4752-97c0-35fc774584d3" width="120"><br> Data Science <br>[LinkedIn](https://www.linkedin.com/in/barbaraangelesortiz/)<br>[GitHub](https://github.com/BarbaraAngelesOrtiz) | <img src="https://media.licdn.com/dms/image/v2/D4E03AQEuJbQop863qQ/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1709975875523?e=1779321600&v=beta&t=D2v9F5O_f7Rf3y1MIGXGemZUWvRMLZ-T43SsMmx81Mk" width="120"><br>Telegram Integration<br>[LinkedIn](https://www.linkedin.com/in/f%C3%A1tima-ujunwa-169b3a18b/)<br>[GitHub](https://github.com/fatimaujunwa) |

<br>

![Status](https://img.shields.io/badge/Status-Completed-success) 
![Reproducible](https://img.shields.io/badge/Reproducible-Yes-brightgreen)

![WAI Ireland](https://img.shields.io/badge/WAI%20Program-yellow) 📅 May 2026

![ML Project](https://img.shields.io/badge/Machine%20Learning-Project-purple)
![Feature Engineering](https://img.shields.io/badge/Feature%20Engineering-Advanced-blueviolet)
![Clustering](https://img.shields.io/badge/Clustering-Worker%20Profiling-teal)
![Explainable AI](https://img.shields.io/badge/Explainable-AI-important)
![Data Cleaning](https://img.shields.io/badge/Data%20Cleaning-ETL-lightgrey)

![Python](https://img.shields.io/badge/python-3.10-blue)
![NumPy](https://img.shields.io/badge/numpy-1.26.0-blue)
![Pandas](https://img.shields.io/badge/pandas-2.1.0-blue)

![Matplotlib](https://img.shields.io/badge/matplotlib-3.8.0-blue)
![Seaborn](https://img.shields.io/badge/seaborn-0.13.0-blue)
![Jupyter](https://img.shields.io/badge/jupyter-notebook-orange)

![KMeans](https://img.shields.io/badge/Clustering-KMeans-green)
![scikit-learn](https://img.shields.io/badge/scikit--learn-1.3.0-orange)

![Interactive Dashboard](https://img.shields.io/badge/UI%2FUX-Interactive%20Dashboard-ff69b4)
![Responsive Design](https://img.shields.io/badge/Design-Responsive-brightgreen)

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Recharts](https://img.shields.io/badge/Recharts-22b5bf?style=for-the-badge&logo=chart.js&logoColor=white)
![Lucide Icons](https://img.shields.io/badge/Lucide_Icons-F05032?style=for-the-badge&logo=lucide&logoColor=white)

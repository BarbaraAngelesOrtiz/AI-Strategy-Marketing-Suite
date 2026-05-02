# Campaign Copilot

**Campaign Copilot** is a next-generation integrated workspace designed to unify high-impact marketing execution with workforce sustainability. It is the first AI suite that blends creative content generation and behavioral targeting with a **Predictive Wellbeing Engine.**

By orchestrating advanced language models, image generation, and robust data science, Campaign Copilot empowers teams to craft hyper-personalized campaigns in seconds while monitoring the "human cost" and psychological safety of the workspace in real-time.

---

## Key Features

The platform features a single-screen, dynamic Campaign Builder wizard:

1. **Audience Intelligence (Persona Pilot)**
   - Acts as an intelligent Growth Strategist using **K-Means Clustering.**
   - Accepts raw behavioral CSV data to dynamically cluster and identify user segments.
   - Transforms complex mathematical groupings into unique, targeted "AI Personas."

2. **Creative Execution (Spark Studio)**
   - Tailored for high-conversion visual ad generation (e.g., social media posts, email headers, posters).
   - Generates hyper-personalized marketing copy customized to the exact behavioral traits of a specific persona segment.
   - Dynamically leverages AI to write compelling copy based on a selected brand tone, strategic goal, and visual aesthetics.
   - Outputs highly detailed image generation prompts that automatically trigger visual asset creation.

3. **Strategic Wellbeing Dashboard (Predictive Insights)**
   - A dedicated Data Science module that uses Logistic Regression to predict psychological comfort.
   - Analyzes critical workforce drivers such as stigma, support index, and fear of consequences.
   - Features a "What-If" simulator to visualize how changes in company culture impact different employee personas.
   
4. **Telegram Campaign Preview**
   - Sends the generated campaign copy and visual creative directly to the manager's Telegram for mobile review and approval before rollout.
   - Real-time Chat ID verification — confirms the bot can reach the recipient before sending, catching invalid IDs immediately.
   - Smart error handling classifies failures (invalid ID, no internet, bot not configured) and surfaces the right recovery action.
   - Each team member sets up their own private Telegram bot in under 2 minutes — see [API_SETUP_GUIDE.md](./API_SETUP_GUIDE.md) Section 4.

---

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

**Data Science & Intelligence** 
* **Pandas & NumPy:** Data cleaning and feature engineering pipeline.
* **Scikit-learn:** K-Means Clustering and Silhouette Analysis for audience segmentation.
* **Logistic Regression:** Predictive modeling for workforce wellbeing.
* **Matplotlib/Seaborn** for behavioral clustering and PCA mapping.
* **httpx:** Async HTTP client powering the Telegram Bot API integration for campaign preview delivery.
* **Telegram Bot API:** Integration for omnichannel campaign delivery.

**Deployment & CI/CD**
*   **Vercel:** Edge-network hosting for the React frontend with continuous integration.
*   **Hugging Face Spaces (Docker):** Cloud container hosting for the FastAPI backend, deployed via the built-in `backend/Dockerfile`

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
│   │   ├── images/                 # Figures
│   │   ├── README/                 # Data Science project documentation
│   │   └── data/                   # Mental health driver datasets
│   └── retail_analytics/           # Audience Persona Engine (K-Means Clustering)
│       ├── notebooks/              # RFM Analysis & Silhouette scoring
│       └── data/                   # Retail sales & behavioral raw data
│
├── frontend/                       # React TypeScript Application (Vite)
│   ├── src/
│   │   ├── constants/modelData.ts  # Model definitions, weights & logic constants 
│   │   ├── components/
│   │   │   ├── CampaignBuilder.tsx # Marketing & Creative wizard
│   │   │   ├── StrategicDashboard.tsx # Wellbeing Analytics UI
│   │   │   └── Showcase.tsx        # Project architecture & Pitch Deck
│   │   ├── App.tsx                 # Main application & routing shell
│   │   ├── index.css               # Global styles & Tailwind injections
│   │   ├── index.html              # HTML entry point & React root container
│   │   └── main.tsx                # Frontend entry point
│   └── public/                     # Sample datasets for live demos
│
├── .github/workflows/              # Deployment automation (Legacy)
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
   - It orchestrates a master prompt combining user constraints, data insights, and strict format rules, sending it to the **Google Gemini API** (Gemini 2.5 Flash).
   - If visual generation is requested, the backend parses the Gemini output for a strict image prompt and invokes the **Hugging Face Inference Client** to generate an image via FLUX.1-schnell.
4. The backend securely saves the campaign to the local **SQLite database** and returns the enriched data, generated copy, and a base FLUX image to the frontend.
5. The **React Compositing Engine** uses `html2canvas` to overlay crisp, accurate Typography directly onto the FLUX background, allowing users to download a flawless, gibberish-free final image.
6. Final artifacts are returned to the UI and optionally pushed to the **Telegram Bot** for approval.

---

## Cloud Deployment & CI/CD

Campaign Copilot utilizes a fully automated, split-architecture deployment pipeline:

1.  **Frontend (Vercel):** The React application is deployed on Vercel. Pushes to the GitHub `main` branch automatically trigger a new Vite build. The frontend uses a dynamic environment variable (`VITE_API_URL`) to seamlessly route requests to the live backend.
2.  **Backend (Hugging Face Spaces):** The FastAPI server is containerized using Docker and hosted on Hugging Face Spaces. The repository utilizes the `backend/Dockerfile` to build the Python backend automatically upon every GitHub push.
3.  **CORS & Security:** The backend explicitly whitelists the frontend URL via FastAPI's CORSMiddleware, ensuring secure cross-origin resource sharing.

---

## Getting Started

**Live Demo:** [https://campaign-copilot-rho.vercel.app/]

Ready to run this locally? Head over to [SETUP.md](./SETUP.md) for detailed instructions on starting the local development environment, and make sure to read the [API_SETUP_GUIDE.md](./API_SETUP_GUIDE.md) to obtain the required free access tokens for the AI models.

**Deploying to production?** See [DEPLOYMENT.md](./DEPLOYMENT.md) for the exact steps to configure Vercel environment variables and Hugging Face Spaces secrets. 

---

## Business Impact

**Campaign Copilot** transcends content generation by addressing both operational efficiency and human capital sustainability:

| Impact Pillar | Strategic Benefit |
| :--- | :--- |
| **Cost Efficiency** | Shrinks the campaign creation pipeline from weeks to **45 seconds**, drastically reducing computational costs and manual labor[cite: 1]. |
| **Democratization** | Enables everyone—from solo entrepreneurs to enterprise teams—to generate professional-grade assets regardless of technical or design skill levels[cite: 1]. |
| **Human Capital ROI** | By monitoring wellbeing through the **Strategic Dashboard**, organizations can proactively prevent burnout, reducing the high costs associated with employee turnover[cite: 1]. |
| **Omnichannel Agility** | The **Telegram Bot** integration allows for instant remote review and approval, significantly accelerating the time-to-market for new campaigns[cite: 1]. |

---

## Final Reflection

The development of this project was driven by a critical observation: marketing strategy and creative execution are often disconnected, and both frequently ignore the health of the team executing them[cite: 1]. 

While we originally conceived these as separate tools—**Persona Pilot** and **Spark Studio**—we realized that true innovation lies in **unification**[cite: 1]. **Copilot Core** does not just optimize click-through rates; it protects the most valuable asset of any organization: its people. We have demonstrated that AI should not replace human intuition, but rather provide the analytical safety net and wellbeing insights necessary for human creativity to flourish.

---

## 🚀 Next Steps (Roadmap v2.0)

The future of the platform focuses on deeper analytical depth and enterprise-grade scalability:

*   **A/B Testing Studio**: A native engine to automatically generate multi-variant matrices for every audience segment directly within the platform[cite: 1].
*   **Advanced Data Lab**: A dedicated exploration environment for senior data analysts to run bespoke exploratory queries and regression tests against proprietary datasets[cite: 1].
*   **Enterprise Operations**: Implementation of collaborative multi-seat workspaces, granular permission layers, and comprehensive historical analytics rollups[cite: 1].
*   **Closed-Loop Feedback**: Integration of real-time ad performance data to allow the AI to learn and self-correct creative styles based on actual market response.

---

## Acknowledgments

**Women in AI (WAI)** <img src="https://media.licdn.com/dms/image/v2/C4D0BAQFFCaD5NW6PQA/company-logo_200_200/company-logo_200_200/0/1630517132012/women_in_ai_ireland_logo?e=1779321600&v=beta&t=JueKc80ux-wd23QPPmkR-X5dl2NTN1EJM5YVPgbSuDs" width="60" style="vertical-align: middle; margin-left: 10px;">

---

## Authors

| **Sheetal Padmanabhan** | **Bárbara Ortiz** | **Ujunwa Fatima** |
|:---:|:---:|:---:|
| <img src="https://avatars.githubusercontent.com/u/168932785?v=4" width="120"><br>Backend and GenAI Developer <br>[LinkedIn](https://www.linkedin.com/in/sheetalpadmanabhan/)<br>[GitHub](https://github.com/sheetalp97) | <img src="https://github.com/user-attachments/assets/5b09823d-e7eb-4752-97c0-35fc774584d3" width="120"><br> Data Science <br>[LinkedIn](https://www.linkedin.com/in/barbaraangelesortiz/)<br>[GitHub](https://github.com/BarbaraAngelesOrtiz) | <img src="https://media.licdn.com/dms/image/v2/D4E03AQEuJbQop863qQ/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1709975875523?e=1779321600&v=beta&t=D2v9F5O_f7Rf3y1MIGXGemZUWvRMLZ-T43SsMmx81Mk" width="120"><br>Telegram Integration<br>[LinkedIn](https://www.linkedin.com/in/f%C3%A1tima-ujunwa-169b3a18b/)<br>[GitHub](https://github.com/fatimaujunwa) |

![Status](https://img.shields.io/badge/Status-Completed-success) 
![Reproducible](https://img.shields.io/badge/Reproducible-Yes-brightgreen)

![WAI Ireland](https://img.shields.io/badge/WAI%20Challenge-yellow) 📅 May 2026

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
![Logistic Regression](https://img.shields.io/badge/Model-Logistic%20Regression-success)
![Random Forest](https://img.shields.io/badge/Model-Random%20Forest-success)
![scikit-learn](https://img.shields.io/badge/scikit--learn-1.3.0-orange)

![Interactive Dashboard](https://img.shields.io/badge/UI%2FUX-Interactive%20Dashboard-ff69b4)
![Responsive Design](https://img.shields.io/badge/Design-Responsive-brightgreen)
![Simulator](https://img.shields.io/badge/Feature-What--If%20Simulator-yellow)

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Recharts](https://img.shields.io/badge/Recharts-22b5bf?style=for-the-badge&logo=chart.js&logoColor=white)
![Lucide Icons](https://img.shields.io/badge/Lucide_Icons-F05032?style=for-the-badge&logo=lucide&logoColor=white)
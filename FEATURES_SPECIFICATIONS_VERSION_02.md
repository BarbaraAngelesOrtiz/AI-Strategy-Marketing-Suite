# Campaign Copilot - Feature Specifications (Version 2)

**Date:** April 19, 2026

---

## 📊 Step 1: Strategy & Audience Intelligence

This step acts as an intelligent strategist, translating raw behavioral data into actionable marketing segments.

* **Dynamic Data Ingestion:** Securely accepts and processes user-provided behavioral CSV datasets.
* **Automated Clustering (K-Means):** Employs Unsupervised Machine Learning in the backend to identify natural groupings and patterns in user behavior. Works without pre-labeled target variables, allowing for "Generic Upload" flexibility (e.g., Churn data, Clickstream data, Survey data, or Sales data).
* **AI-Generated Persona Identities (Groq):** Leverages Groq (Meta Llama 4 Scout 17B) to analyze mathematical centroids and assign catchy names and detailed descriptions to each cluster. These identities are automatically populated in the "Insights" dashboard.
* **Interactive Targeting:**
    * **Dynamic Dropdown:** Automatically populated with the Groq-assigned names once the CSV is analyzed.
    * **Segment Insights:** Selecting a segment displays a behavioral breakdown of that specific group.
    * **Segmented Creative Generation:** Users can trigger Step 2 (Creative Execution) for a specific persona, ensuring the generated ads are hyper-personalized to that group's traits.
* **Actionable Analytics & Exports:**
    * **Segmented CSV Download:** Export the original file with a new column appended specifying exactly which persona group each entry belongs to.
    * **Scatter Plot Export:** Download the PCA (Principal Component Analysis) Plot to visualize clustering density, featuring a legend with the Groq-assigned persona names.
    * **Creative Export:** Download the generated ad copy and images for the specific segment.

---

## 🎨 Step 2: Creative Execution

The Creative Execution step is a rapid-prototyping creative engine designed to generate high-fidelity marketing assets based on strategic inputs from Step 1.

* **Dual-Asset AI Generation:** Simultaneously generates high-conversion ad copy (via Google Gemini 2.5 Flash) and professional visual headers (via FLUX.1-schnell on Hugging Face).
* **"No-Gibberish" Visual Guardrails:** The image generation logic is custom-coded to ensure visual clarity. It is currently restricted to display only the specific Product/Service Name as text on the generated image to avoid AI-generated text artifacts.
* **Strategic Copywriting (Gemini):** Generates contextual SMS promotions, marketing emails (including subject lines), and social captions. Incorporates Brand Intelligence by analyzing the description, target audience, and specific occasion provided by the user.
* **Aesthetic Customization:**
    * **Color Profiles:** Choose from several professional presets or upload a reference image to automatically extract a specific color palette.
    * **Brand Tone:** Select preset identities (e.g., Witty, Professional, Luxury) or upload a reference image to guide the visual and textual "vibe."
* **Asset Export:** A dedicated **Download Creative** button allows for immediate local saving of the generated visual assets.

---

## ☁️ Module 3: Infrastructure & Deployment

A robust, distributed architecture designed for high availability and rapid scaling.

* **Full-Stack Split Architecture:**
    * **Frontend:** React 18 & Vite hosted on Vercel for lightning-fast UI delivery. Single-screen, dynamic split-view interface (tabbed navigation has been completely removed).
    * **Backend:** FastAPI hosted on Hugging Face Spaces for high-performance ML inference and Python processing.
* **Database:** SQLModel / SQLite (`campaigns.db`) for lightweight, structured campaign storage.
* **Dockerized Environment:** The backend is fully containerized, ensuring that libraries (Scikit-learn, Pandas, etc.) remain consistent between local development and production.
* **Environment Security:** Production-grade protection of API keys (Google Gemini, Groq, and Hugging Face) using secure environment variables.

> [!NOTE] 
> **Hosting Note:** Currently operating on a stable personal cloud environment to ensure 100% uptime and stability.
> 
> **Migration Plan:** Final transition to the shared WAI repository and credentials will be initiated once service access is granted by the team, estimated for the final integration stage next week.

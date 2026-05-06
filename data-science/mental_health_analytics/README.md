# 🧠 Employee Wellbeing & Mental Health Analytics

### *A Descriptive and Exploratory Data Analysis Pipeline*

## 📌 Project Overview

This project delivers an analytical framework designed to explore and quantify psychological safety and mental health trends within corporate environments. The current focus is entirely on data cleaning, exploratory data analysis (EDA), and creating a robust feature space from raw survey data.

## 🏗️ Technical Architecture

The project follows a **Medallion Data Architecture** to ensure scalability and reproducibility:

  * **Silver Layer:** Standardized cleaning and normalization of raw survey entries.
  * **Gold Layer:** High-value features, including composite indices and technical slugs.
  * **Analysis Layer:** Statistical artifacts and EDA reports.

-----

## 🚀 Key Features & Methodology

### 1\. Data Cleaning Pipeline
A schema-driven cleaning strategy to:
- Standardize categorical responses
- Preserve semantic meaning in ordinal fields
- Handle conditional logic consistently
- Remove structural inconsistencies

### 2\. Exploratory Data Analysis (EDA)
- Conducts automated missing value diagnosis.
- Generates statistical summaries and value audits for all survey queries.
- Investigates data patterns to understand variable correlation.

### 3\. Advanced Feature Engineering (Composite Indices)

We moved beyond individual survey questions by constructing latent organizational constructs:

  * **Support Index:** Quantifies benefits awareness and organizational resources.
  * **Stigma Index:** Measures the "Silence Cost" and perceived career risk of disclosure.

-----

## 📁 Repository Structure

```bash
├── data/
│   └── raw/               # Original survey data
├── src/                   # Modular Python scripts (Cleaning, Analysis, Features)
├── requirements.txt       # Libraries
└── notebooks/             # Orchestration (main.ipynb, simulator.ipynb)
```

-----

## 🛠 Technical Stack

* Python
* Pandas
* NumPy
* Matplotlib
* Seaborn

-----

## 🧮 Outputs

The pipeline generates a set of artifacts used for analytical decision-making:

- **Cleaned Dataset:** A standardized Silver Layer version of the raw survey data.
- **Feature-Engineered Dataset:** The Gold Layer containing composite indices.
- **Statistical Summaries:** EDA reports, unique value tracking, and correlation matrices.

-----

## 🔄 Installation & Usage

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/mental-health-analytics.git
    ```
2.  **Install dependencies:**
    ```bash
    pip install -r requirements.txt
    ```
3.  **Run the Pipeline:**
    Open `main.ipynb` and execute all cells to reproduce the cleaning and EDA phases. The processed output will be saved automatically into `data/processed/`.

4.  **Test with Campaign Copilot:**
    Upload the generated CSV from `data/processed/mental_health_features.csv` directly into the Campaign Builder's CSV upload field to trigger audience clustering, persona generation, and the Data Insights Dashboard.

-----

## Author

**Bárbara Ángeles Ortiz**

<img src="https://github.com/user-attachments/assets/30ea0d40-a7a9-4b19-a835-c474b5cc50fb" width="115">

[LinkedIn](https://www.linkedin.com/in/barbaraangelesortiz/) | [GitHub](https://github.com/BarbaraAngelesOrtiz)

![Status](https://img.shields.io/badge/Status-Completed-success) 
![Reproducible](https://img.shields.io/badge/Reproducible-Yes-brightgreen)

![WAI Ireland](https://img.shields.io/badge/WAI%20Challenge-yellow) 📅 May 2026

![Data Cleaning](https://img.shields.io/badge/Data%20Cleaning-ETL-lightgrey)
![EDA](https://img.shields.io/badge/Exploratory%20Data%20Analysis-orange)
![Feature Engineering](https://img.shields.io/badge/Feature%20Engineering-Advanced-blueviolet)

![Python](https://img.shields.io/badge/python-3.10-blue)
![NumPy](https://img.shields.io/badge/numpy-1.26.0-blue)
![Pandas](https://img.shields.io/badge/pandas-2.1.0-blue)

![Matplotlib](https://img.shields.io/badge/matplotlib-3.8.0-blue)
![Seaborn](https://img.shields.io/badge/seaborn-0.13.0-blue)
![Jupyter](https://img.shields.io/badge/jupyter-notebook-orange)

# Retail Analytics: Data Preparation & Campaign Copilot

This repository module contains the primary data preparation and feature engineering pipelines for the **Campaign Copilot** project. It details the ingestion, cleaning, and transformation of raw retail transaction data into actionable dataset.

## Folder Structure

```text
retail_analytics/
├── data/
│   ├── processed/
│   │   └── retail_sales_data.csv     # (Campaign Copilot Input)
│   └── raw/
│       └── online_retail_raw.xlsx    # Raw transactional dataset
└── notebooks/
    ├── 01_retail_cleaning_eda.ipynb  # Primary cleaning and EDA pipeline
    └── persona_feasibility_scatter.png
```

## Technical Rationale & Marketing Logic

The objective of this pipeline is to synthesize thousands of noisy transaction logs into clear, actionable customer profiles. The `01_retail_cleaning_eda.ipynb` notebook implements the following preprocessing steps:

### 1. Handling Missing CustomerIDs (Filtering for Reach)
- **Engineering Step:** Drop all records where `CustomerID` is null.
- **Marketing Logic:** A core requirement of Campaign Copilot is delivering targeted marketing copy. Customers without a unique identifier represent non-attributable revenue (e.g., anonymous checkout); they cannot be targeted for personalized lifecycle campaigns.

### 2. The RFM Feature Engineering Model
We consolidate sparse transactional data into three core behavioral dimensions (Recency, Frequency, Monetary). 

- **Recency ($R$):** Days since last purchase.
  - *Marketing Logic:* Highlights "Active" versus "At-Risk" or "Churned" customers. High recency demands win-back campaigns, whereas low recency indicates high current engagement.
  - *Formula:* $$ R = D_{ref} - D_{max} $$ Where $D_{ref}$ is the analytical reference date and $D_{max}$ is the most recent `InvoiceDate`.

- **Frequency ($F$):** Total unique orders per customer.
  - *Marketing Logic:* Differentiates "One-off Shoppers" from "Brand Loyalists," directly informing retention investment strategies.
  - *Formula:* $$ F = \sum_{i=1}^{n} \text{Distinct}(\text{InvoiceNo}_i) $$

- **Monetary ($M$):** Total lifetime spend.
  - *Marketing Logic:* Separates "VIP Spenders" from "Discount/Budget Shoppers," allowing for tailored promotional discounting.
  - *Formula:* $$ M = \sum (\text{Quantity} \times \text{UnitPrice}) $$

### 3. IQR Outlier Removal
- **Engineering Step:** Statistical removal of extreme values using the Interquartile Range (IQR). Filtering boundaries are set using a $3 \times IQR$ multiplier to ensure standard variance.
  - *Formula:* 
    $$ IQR = Q_3 - Q_1 $$
    $$ \text{Valid Range} = [Q_1 - 3(IQR), Q_3 + 3(IQR)] $$
- **Marketing Logic:** Removing extreme statistical "Whales" ensures our generated personas represent the common, addressable audience. If left in, extreme outliers naturally skew K-Means cluster centroids, causing the Copilot to generate campaigns for anomalies rather than the median customer base.

### 4. Dimensional Scaling
- **Engineering Step:** Applying `StandardScaler` to normalize dimensions.
  - *Formula:* $$ z = \frac{x - \mu}{\sigma} $$
- **Marketing Logic:** Recency (days) and Monetary (dollars) operate on vastly different scales than Frequency (single digits). Normalizing the data ensures that no single operational metric disproportionately dominates the distancing algorithms used during segmentation.

## Project Alignment: Campaign Copilot Backend

The output of this pipeline is the canonical `retail_sales_data.csv` (saved directly into the `processed` data layer). 

This pre-processed matrix serves as the direct input dependency for the Campaign Copilot backend module. By providing an aggregated, statistically clean baseline of consumer groups, it ensures the upstream K-Means clustering models can efficiently map distinct centroids. The Campaign Copilot's Generative AI features then consume these distinct personas to draft hyper-automated, highly personalized email outreach.
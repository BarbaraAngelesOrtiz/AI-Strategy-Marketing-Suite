# Retail Analytics: Data Preparation & Campaign Copilot

This repository module contains the primary data preparation and feature engineering pipelines for the **Campaign Copilot** project. It details the ingestion, cleaning, and transformation of raw retail transaction data into actionable dataset.

## Folder Structure

```text
retail_analytics/
├── data/
│   └── raw/
│       └── online_retail_raw.xlsx    # Raw transactional dataset
└── notebooks/
    └── 01_retail_cleaning_eda.ipynb  # Primary cleaning and EDA pipeline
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

## Using the Output with Campaign Copilot

The output of this pipeline is the processed `retail_sales_data.csv`, saved into the `data/processed/` directory after running the notebook.

To test the full Campaign Copilot platform with this data:
1. Run all cells in `notebooks/01_retail_cleaning_eda.ipynb`
2. Locate the generated CSV at `data/processed/retail_sales_data.csv`
3. Upload it directly into the Campaign Builder's CSV upload field
4. The platform will automatically trigger K-Means audience clustering, generate AI Personas, and populate the Data Insights Dashboard
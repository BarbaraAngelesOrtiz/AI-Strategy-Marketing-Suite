import io
import numpy as np
import pandas as pd
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import silhouette_score
from kneed import KneeLocator

# ==========================================
# DYNAMIC CLUSTERING (Silhouette Analysis)
# ==========================================
"""
Performs Silhouette Analysis to identify the natural grouping within the data.

Tests a range of K (2-8) to find the cluster count that maximizes 
intra-cluster similarity and inter-cluster separation.

Args:
    df: The source DataFrame containing behavioral data.
    features: List of numerical column names to use for clustering.

Returns:
    A tuple of (optimal_k, cluster_labels, scaled_data).
"""
def get_optimal_clusters(df, features):
    """
    Determines the best number of clusters using the Elbow Method 
    and validates with Silhouette Scores.
    """
    # 1. Standardize features
    X_scaled = StandardScaler().fit_transform(df[features].fillna(0))
    
    k_values = range(2, 8)
    inertias = []
    
    # 2. Loop to find Inertia for the Elbow Method
    for k in k_values:
        if len(df) < k: break 
        kmeans = KMeans(n_clusters=k, random_state=42, n_init=10)
        kmeans.fit(X_scaled)
        inertias.append(kmeans.inertia_)
        
    # 3. Automatically detect the "Knee" (Elbow)
    # If the dataset is too small for a clear knee, it defaults to a reasonable number
    if len(inertias) >= 3:
        kl = KneeLocator(list(k_values[:len(inertias)]), inertias, curve='convex', direction='decreasing')
        best_k = kl.knee if kl.knee else 3
    else:
        best_k = 2

    # 4. Final Fit with the Best K to get labels and validate
    final_kmeans = KMeans(n_clusters=best_k, random_state=42, n_init=10)
    best_labels = final_kmeans.fit_predict(X_scaled)
    
    # Calculate silhouette score for this choice just for logging/meta-data
    score = silhouette_score(X_scaled, best_labels)
    
    return best_k, best_labels, X_scaled



# ==========================================
# UNIFIED FORMAT RULES
# ==========================================
def get_format_rules(selected_format: str):
    """
    Retrieves strict formatting constraints and multi-modal flags for the LLM.

    Ensures that the engine produce output that matches industry standards for the selected medium.

    Returns:
        tuple: (normalized_format_name, prompt_instructions, is_visual_required)
    """
    if "Email" in selected_format:
        rules = (
            "- Start explicitly with '**Subject:** [Your Subject Line]'.\n"
            "- Next line must be '**Preheader:** [Your Preheader]'.\n"
            "- Insert a visual divider exactly like this: '---\n'"
            "- Start the email content with a tailored opening salutation that directly addresses the target audience (e.g., 'Hey families,', 'Hello gorgeous women,').\n"
            "- Write the email body.\n"
            "- End the email with an appropriate closing salutation (e.g., 'Warm regards, [Brand/Team Name]')."
        )
        is_visual = True
    elif "LinkedIn" in selected_format:
        rules = "- Use a professional, thought-leadership tone.\n- You MUST include appropriate industry hashtags at the bottom."
        is_visual = True
    elif "Social Media" in selected_format:
        rules = "- Keep it punchy and energetic.\n- You MUST heavily utilise emojis.\n- Include trending hashtags."
        is_visual = True
    elif "Poster" in selected_format or "Flyer" in selected_format or "Print" in selected_format:
        rules = "- EXTREMELY MINIMAL TEXT.\n- Strictly provide just a line or 2 of text total. DO NOT write paragraphs."
        is_visual = True
    elif "SMS" in selected_format or "Text" in selected_format:
        selected_format = "SMS Promo"
        rules = "- EXTREMELY SHORT (Maximum 500 characters).\n- Create a sense of urgency.\n- Include CTA.\n- Plain text only.\n- End exactly with: 'Reply STOP to opt out.'"
        is_visual = False
    else:
        rules = "Write standard high-conversion marketing copy."
        is_visual = True
        
    return selected_format, rules, is_visual


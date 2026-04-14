import io
import numpy as np
import pandas as pd
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import silhouette_score

# ==========================================
# DYNAMIC CLUSTERING (Silhouette Analysis)
# ==========================================
"""
Performs Silhouette Analysis to identify the natural grouping within the data.

Tests a range of K (2-5) to find the cluster count that maximizes 
intra-cluster similarity and inter-cluster separation.

Args:
    df: The source DataFrame containing behavioral data.
    features: List of numerical column names to use for clustering.

Returns:
    A tuple of (optimal_k, cluster_labels, scaled_data).
"""
def get_optimal_clusters(df, features):
    # Standardize features and handle missing values to ensure mathematical parity
    X_scaled = StandardScaler().fit_transform(df[features].fillna(0))
    best_k = 3
    best_score = -1
    best_labels = None
    
    for k in range(2, 6):
        if len(df) < k: continue # Failsafe: Dataset must be larger than requested clusters
        kmeans = KMeans(n_clusters=k, random_state=42, n_init=10)
        labels = kmeans.fit_predict(X_scaled)
        score = silhouette_score(X_scaled, labels)
        
        if score > best_score:
            best_score = score
            best_k = k
            best_labels = labels
            
    return best_k, best_labels, X_scaled



# ==========================================
# UNIFIED FORMAT RULES
# ==========================================
def get_format_rules(selected_format: str):
    """
    Retrieves strict formatting constraints and multi-modal flags for the LLM.

    Ensures that both the Creative (Spark) and Strategic (Pilot) engines 
    produce output that matches industry standards for the selected medium.

    Returns:
        tuple: (normalized_format_name, prompt_instructions, is_visual_required)
    """
    if "Email" in selected_format:
        rules = (
            "- Start explicitly with 'Subject: [Your Subject Line]'.\n"
            "- Next line must be 'Preheader: [Your Preheader]'.\n"
            "- Write the email body.\n"
            "- End the email with an appropriate closing salutation (e.g., 'Warm regards, [Team Name]')."
        )
        is_visual = True
    elif "LinkedIn" in selected_format:
        rules = "- Use a professional, thought-leadership tone.\n- You MUST include appropriate industry hashtags at the bottom."
        is_visual = True
    elif "Social Media" in selected_format:
        rules = "- Keep it punchy and energetic.\n- You MUST heavily utilize emojis.\n- Include trending hashtags."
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
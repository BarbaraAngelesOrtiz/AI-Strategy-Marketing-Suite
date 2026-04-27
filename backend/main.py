import re, io, base64, json, os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlmodel import create_engine, Session
from huggingface_hub import InferenceClient
import google.generativeai as genai 
from groq import Groq 
import pandas as pd
import numpy as np
from sklearn.decomposition import PCA
import matplotlib
matplotlib.use('Agg') 
import matplotlib.pyplot as plt
import seaborn as sns

# Internal Module Imports
from dotenv import load_dotenv
from models import Campaign, SQLModel
from utils import get_optimal_clusters, get_format_rules

# Load Environment
load_dotenv(override=True)

GEMINI_KEY = os.getenv("GEMINI_API_KEY")
HF_KEY = os.getenv("HF_API_KEY")
GROQ_KEY = os.getenv("GROQ_API_KEY")

# Masked Boot Log
if GEMINI_KEY:
    print(f"🚀 CAMPAIGN BUILDER SYSTEM BOOT: Gemini Key Active -> {GEMINI_KEY[:4]}...{GEMINI_KEY[-4:]}")

MODEL_GEMINI = os.getenv("GEMINI_MODEL", "gemini-2.5-flash")
MODEL_LLAMA = os.getenv("GROQ_MODEL", "meta-llama/llama-4-scout-17b-16e-instruct")
MODEL_FLUX = os.getenv("FLUX_MODEL", "black-forest-labs/FLUX.1-schnell")

# Database Initialization
sqlite_url = "sqlite:///campaigns.db" # Renamed DB for consistency
engine = create_engine(sqlite_url, connect_args={"check_same_thread": False})

app = FastAPI(title="CampaignBuilder API")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

genai.configure(api_key=GEMINI_KEY)
hf_client = InferenceClient(provider="hf-inference", token=HF_KEY)

@app.on_event("startup")
def on_startup():
    SQLModel.metadata.create_all(engine)

# ==========================================
# 1. AUDIENCE INTELLIGENCE ENDPOINT 
# ==========================================
@app.post("/api/persona/analyze")
def analyze_persona_data(data: dict):
    """
    Analyzes uploaded CSV data to identify behavioral clusters.
    Used by CampaignBuilder to power 'Data-Driven' mode.
    """
    temp_groq_client = Groq(api_key=GROQ_KEY)
    
    try:
        csv_io = io.StringIO(data['csvData'])
        df = pd.read_csv(csv_io)
        features = df.select_dtypes(include=[np.number]).columns.tolist()
        
        # Silhouette Analysis
        best_k, clusters, X_scaled = get_optimal_clusters(df, features)
        summary = df.groupby(clusters)[features].mean().to_string()
        
        # Interpret mathematical clusters into human personas
        name_prompt = f"""
        Based on these {best_k} cluster averages, provide a JSON list of exactly {best_k} catchy persona names AND a short, 1-sentence behavioral description for each.
        Format EXACTLY like this:
        {{
            "personas": [
                {{"name": "Name 1", "description": "Short description of their specific behaviors."}},
                ... (output exactly {best_k} items)
            ]
        }}
        
        Data:
        {summary}
        """
        
        res = temp_groq_client.chat.completions.create(
            model=MODEL_LLAMA,
            messages=[{"role": "user", "content": name_prompt}],
            response_format={ "type": "json_object" }
        )
        persona_data = json.loads(res.choices[0].message.content).get("personas", [])

        cluster_names = []
        for cluster_id in clusters:
            if cluster_id < len(persona_data):
                cluster_names.append(persona_data[cluster_id].get("name", f"Segment {cluster_id}"))
            else:
                cluster_names.append(f"Segment {cluster_id}")

        # PCA Visualization
        pca = PCA(n_components=2)
        X_pca = pca.fit_transform(X_scaled)
        
        plt.figure(figsize=(8, 5))
        sns.scatterplot(x=X_pca[:,0], y=X_pca[:,1], hue=cluster_names, palette="viridis", s=100)
        plt.title(f"CampaignBuilder Behavioral Segmentation (K={best_k})")
        plt.legend(title="AI Personas", bbox_to_anchor=(1.05, 1), loc='upper left')
        
        buf = io.BytesIO()
        plt.savefig(buf, format="PNG", bbox_inches="tight")
        plt.close() 
        plot_base64 = base64.b64encode(buf.getvalue()).decode()

        # Enriched Dataset Generation
        df['Persona'] = [cluster_names[i] for i in clusters]
        enriched_csv_str = df.to_csv(index=False)

        return {
            "personas": persona_data, 
            "cluster_map": f"data:image/png;base64,{plot_base64}",
            "enriched_csv": enriched_csv_str  
        }

    except Exception as e:
        print(f"CampaignBuilder Analysis Error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

# ==========================================
# 2. CAMPAIGNBUILDER ENDPOINT
# ==========================================
@app.post("/api/campaign-builder", response_model=Campaign)
def campaign_builder_endpoint(campaign: Campaign):
    """
    Unified entry point for generating campaigns.
    Handles both creative aesthetics and behavioral intelligence.
    """
    return run_campaign_logic(campaign, role="Creative Director & Growth Strategist")

# ==========================================
# MASTER GENERATION ENGINE
# ==========================================
def run_campaign_logic(campaign: Campaign, role: str):
    try:
        # TONE LOGIC
        if campaign.toneMode == "reference" and campaign.toneFileBase64:
            tone_instruction = "Ensure the tone matches the uploaded brand reference documentation perfectly."
        else:
            tone_instruction = f"Use a {campaign.tonePreset} brand voice."

        # COLOR LOGIC
        if campaign.colorMode == "reference" and campaign.colorImageBase64:
            color_instruction = "Apply the specific aesthetic, lighting, and color palette from the provided brand reference image."
        else:
            color_instruction = f"Apply a {campaign.colorPreset} aesthetic."

        actual_format, format_instructions, is_visual = get_format_rules(campaign.format)

        # BEHAVIORAL INTELLIGENCE LOGIC
        clustering_context = ""
        if campaign.csvData:
            try:
                csv_io = io.StringIO(campaign.csvData)
                df = pd.read_csv(csv_io)
                features = df.select_dtypes(include=[np.number]).columns.tolist()
                best_k, clusters, X_scaled = get_optimal_clusters(df, features)
                summary = df.groupby(clusters)[features].mean().to_string()
                
                clustering_context = f"""
                SCIENTIFIC BEHAVIORAL DATA:
                We have clustered the user base into {best_k} statistical groups. Here are their trait averages:
                {summary}
                
                CRITICAL INSTRUCTION: Analyze the '{campaign.targetAudience}' segment. Use the statistical clusters to personalize the copy based on these specific behavioral metrics.
                """
            except Exception: pass

        # MASTER PROMPT
        prompt = f"""
        Act as a Senior {role}. Expert in {actual_format}. {tone_instruction}
        
        Product/Service: {campaign.productName}
        Target Audience Segment: {campaign.targetAudience}
        Goal: {campaign.strategicGoal}
        Occasion/Event: {campaign.occasion}
        Theme/Insights: {campaign.key_description}
        
        {clustering_context}
        
        RULES:
        {format_instructions}
        - Start IMMEDIATELY with the copy. No intro.
        - Output ONLY the final marketing copy.
        """

        # IMAGE PROMPT LOGIC
        if is_visual:
            scene_description = campaign.customImagePrompt.strip() if campaign.customImagePrompt and campaign.customImagePrompt.strip() else f"lifestyle photography tailored to {campaign.targetAudience}, celebrating {campaign.occasion}"

            prompt += f"""
            At the very end, write exactly:
            IMAGE_PROMPT: [High-resolution, commercial photography for {campaign.productName}. 
            The scene is a text-free composition featuring {scene_description}.
            COLOR & ART DIRECTION: {color_instruction}.
            CRITICAL: NO TEXT, LOGOS, OR WATERMARKS. Clean photographic canvas.]
            """

        model = genai.GenerativeModel(MODEL_GEMINI)
        response = model.generate_content(prompt)
        text_output = response.text

        # IMAGE PARSING & GENERATION
        if is_visual:
            match = re.search(r"(?:\*\*|)?IMAGE_PROMPT(?:\*\*|)?\s*:\s*", text_output, re.IGNORECASE)
            if match:
                campaign.generated_copy = text_output[:match.start()].strip()
                raw_image_desc = text_output[match.end():].strip()
                clean_image_desc = raw_image_desc.strip("[]").replace("**", "")

                image = hf_client.text_to_image(clean_image_desc, model=MODEL_FLUX)
                buffered = io.BytesIO()
                image.save(buffered, format="JPEG")
                campaign.image_url = f"data:image/jpeg;base64,{base64.b64encode(buffered.getvalue()).decode()}"
            else:
                campaign.generated_copy = text_output.strip()
        else:
            campaign.generated_copy = text_output.strip()

        # PERSISTENCE
        with Session(engine) as session:
            session.add(campaign)
            session.commit()
            session.refresh(campaign)
        return campaign

    except Exception as e:
        print(f"CAMPAIGNBUILDER CRITICAL ERROR: {e}")
        raise HTTPException(status_code=500, detail=str(e))
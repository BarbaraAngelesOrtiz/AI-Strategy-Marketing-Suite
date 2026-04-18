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
matplotlib.use('Agg') # Essential for headless server environments
import matplotlib.pyplot as plt
import seaborn as sns

# Internal Module Imports
from dotenv import load_dotenv
from models import Campaign, SQLModel
from utils import get_optimal_clusters, get_format_rules

# Environment & Configuration
load_dotenv(override=True)

# Securely retrieve keys from the .env vault
GEMINI_KEY = os.getenv("GEMINI_API_KEY")
HF_KEY = os.getenv("HF_API_KEY")
GROQ_KEY = os.getenv("GROQ_API_KEY")

# Model identifiers pulled from environment with reliable fallbacks
MODEL_GEMINI = os.getenv("GEMINI_MODEL", "gemini-2.5-flash")
MODEL_LLAMA = os.getenv("GROQ_MODEL", "meta-llama/llama-4-scout-17b-16e-instruct")
MODEL_FLUX = os.getenv("FLUX_MODEL", "black-forest-labs/FLUX.1-schnell")

# DATABASE & CLIENT INITIALIZATION

sqlite_url = "sqlite:///campaigns.db"
engine = create_engine(sqlite_url, connect_args={"check_same_thread": False})

app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

genai.configure(api_key=GEMINI_KEY) # Your Gemini Key
hf_client = InferenceClient(
    provider="hf-inference", 
    token=HF_KEY
)

@app.on_event("startup")
def on_startup():
    SQLModel.metadata.create_all(engine)


# ==========================================
# PERSONA PILOT ENDPOINTS 
# ==========================================

@app.post("/api/persona-pilot/analyze")
def analyze_persona_data(data: dict):
    """
    Analyzes uploaded CSV data to identify behavioral clusters.
    Returns generated persona names, descriptions, and a PCA visualization.
    """
    temp_groq_client = Groq(api_key=GROQ_KEY)
    
    try:
        csv_io = io.StringIO(data['csvData'])
        df = pd.read_csv(csv_io)
        features = df.select_dtypes(include=[np.number]).columns.tolist()
        
        # Identify optimal grouping using Silhouette Analysis
        best_k, clusters, X_scaled = get_optimal_clusters(df, features)
        summary = df.groupby(clusters)[features].mean().to_string()
        
        # Utilize Llama 4 via Groq to interpret the mathematical clusters into human personas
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

        # Map the raw numeric clusters to the new AI-generated names
        # We use a safe fallback just in case the AI generated fewer names than clusters
        cluster_names = []
        for cluster_id in clusters:
            if cluster_id < len(persona_data):
                cluster_names.append(persona_data[cluster_id].get("name", f"Segment {cluster_id}"))
            else:
                cluster_names.append(f"Segment {cluster_id}")

        # # Principal Component Analysis (PCA) for 2D visualization\
        pca = PCA(n_components=2)
        X_pca = pca.fit_transform(X_scaled)
        
        plt.figure(figsize=(8, 5))
        sns.scatterplot(x=X_pca[:,0], y=X_pca[:,1], hue=cluster_names, palette="viridis", s=100)
        plt.title(f"Behavioral Segments (Optimal K={best_k})")
        # Move the legend outside the chart so it doesn't cover up any data points
        plt.legend(title="Personas", bbox_to_anchor=(1.05, 1), loc='upper left')
        
        buf = io.BytesIO()
        plt.savefig(buf, format="PNG", bbox_inches="tight")
        plt.close() 
        plot_base64 = base64.b64encode(buf.getvalue()).decode()

        # ==========================================
        # ENRICH THE ORIGINAL DATASET
        # ==========================================
        # Create a new column in the dataframe mapping the cluster ID to the AI Persona Name
        df['Persona'] = [cluster_names[i] for i in clusters]
        
        # Convert the updated dataframe back to a CSV string
        enriched_csv_str = df.to_csv(index=False)

        # Update the return statement to include the enriched_csv
        return {
            "personas": persona_data, 
            "cluster_map": f"data:image/png;base64,{plot_base64}",
            "enriched_csv": enriched_csv_str  # <--- Added this line
        }

    except Exception as e:
        print(f"Analysis Error: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/persona-pilot/generate", response_model=Campaign)
def generate_pilot_strategy(campaign: Campaign):
    """Strategic entry point for data-driven campaign generation."""
    return run_campaign_logic(campaign, role="Growth Strategist")

# ==========================================
# SPARK STUDIO ENDPOINTS
# ==========================================

@app.post("/api/spark-studio", response_model=Campaign)
def spark_studio_endpoint(campaign: Campaign):
    """Creative entry point for high-conversion visual ad generation."""
    return run_campaign_logic(campaign, role="Creative Director")

# ==========================================
# MASTER GENERATION ENGINE (Used by both UIs)
# ==========================================
def run_campaign_logic(campaign: Campaign, role: str):
    """
    Unified engine that combines behavioral data, brand tone, and 
    formatting rules to generate final copy and image prompts.
    """
    try:

        # DEFINE TONE INSTRUCTION
        # Check if the user uploaded a custom tone guide
        if campaign.toneMode == "reference" and campaign.toneFileBase64:
            tone_instruction = "Ensure the tone matches the uploaded brand reference documentation perfectly."
        else:
            tone_instruction = f"Use a {campaign.tonePreset} brand voice."

        # DEFINE COLOR INSTRUCTION
        # Check if the user uploaded a brand color/aesthetic image
        if campaign.colorMode == "reference" and campaign.colorImageBase64:
            color_instruction = "Apply the specific aesthetic, lighting, and color palette from the provided brand reference image."
        else:
            color_instruction = f"Apply a {campaign.colorPreset} aesthetic."

        # Retrieve strict format constraints and target requirements
        actual_format, format_instructions, is_visual = get_format_rules(campaign.format)

        # Personalize generation context if behavioral data is provided
        clustering_context = ""
        if campaign.csvData:
            try:
                csv_io = io.StringIO(campaign.csvData)
                df = pd.read_csv(csv_io)
                features = df.select_dtypes(include=[np.number]).columns.tolist()
                
                # Re-calculate optimal clusters to provide Gemini with specific trait insights
                best_k, clusters, X_scaled = get_optimal_clusters(df, features)
                summary = df.groupby(clusters)[features].mean().to_string()
                
                clustering_context = f"""
                SCIENTIFIC BEHAVIORAL DATA:
                We have clustered the user base into {best_k} statistical groups. Here are their average trait values:
                {summary}
                
                CRITICAL INSTRUCTION: Analyze the '{campaign.targetAudience}' segment. Identify which of the statistical clusters best matches their name. Then, use those specific behavioral statistics to heavily personalize their pain points in the copy.
                """
            except Exception: pass

        # Orchestrate the master prompt for Gemini
        prompt = f"""
        Act as a Senior {role}. Expert in {actual_format}. {tone_instruction}
        
        Product/Service: {campaign.productName}
        Target Audience Segment: {campaign.targetAudience}
        Goal: {campaign.strategicGoal}
        Occasion/Event: {campaign.occasion}
        Theme/Insights/Description: {campaign.key_description}
        
        {clustering_context}
        
        RULES:
        {format_instructions}
        - Start IMMEDIATELY with the copy. No intro fluff. 
        - DO NOT write an essay, strategic rationale, or explanation. ONLY output the final marketing copy.
        """

        # Integrate strict Image Prompt format
        if is_visual:
            prompt += f"""
            At the very end, write exactly:
            IMAGE_PROMPT: [Cinematic commercial photography of {campaign.productName}. 
            The background features elements relevant to the {campaign.targetAudience} audience and the {campaign.occasion} occasion in a high-quality lifestyle scene.
            COLOR ART DIRECTION: {color_instruction}. Ensure the lighting and environment colors reflect this aesthetic perfectly.
            TEXT OVERLAY: "{campaign.productName}" written in massive, bold, high-contrast white 3D typography.
            CONTRAST SHIELD: Apply a soft dark vignette around the edges and a subtle shadow behind the text.
            NO GIBBERISH. NO OTHER WORDS. ONLY "{campaign.productName}".]
            """

        # Generate copy via Gemini
        model = genai.GenerativeModel(MODEL_GEMINI)
        response = model.generate_content(prompt)
        text_output = response.text

        # Parse output for Image Generation
        if is_visual:
            match = re.search(r"(?:\*\*|)?IMAGE_PROMPT(?:\*\*|)?\s*:\s*", text_output, re.IGNORECASE)
            
            if match:
                campaign.generated_copy = text_output[:match.start()].strip()
                
                raw_image_desc = text_output[match.end():].strip()
                clean_image_desc = raw_image_desc.strip("[]").replace("**", "")

                # Call FLUX image generation via HuggingFace
                image = hf_client.text_to_image(clean_image_desc, model=MODEL_FLUX)
                buffered = io.BytesIO()
                image.save(buffered, format="JPEG")
                campaign.image_url = f"data:image/jpeg;base64,{base64.b64encode(buffered.getvalue()).decode()}"
            else:
                campaign.generated_copy = text_output.strip()
                campaign.image_url = None
        else:
            campaign.generated_copy = text_output.strip()
            campaign.image_url = None

        # Persist the final campaign record to the database
        with Session(engine) as session:
            session.add(campaign)
            session.commit()
            session.refresh(campaign)
        return campaign

    except Exception as e:
        print(f"CRITICAL ERROR: {e}")
        raise HTTPException(status_code=500, detail=str(e))
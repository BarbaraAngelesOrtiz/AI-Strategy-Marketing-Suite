from sqlmodel import Field, SQLModel

"""
Data model for marketing campaigns.
Synchronized with the React frontend formData structure to support 
both Spark Studio (creative) and Persona Pilot (data-driven) modules.
"""
class Campaign(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    
    # Core Campaign Metadata
    productName: str = Field(default="") 
    key_description: str = Field(default="") # Maps to 'Data Insights' (Pilot) or 'Description' (Spark)
    occasion: str = Field(default="")        # Campaign event (e.g., Black Friday) for Spark
    strategicGoal: str = Field(default="")   # Business objective for Persona Pilot
    targetAudience: str = Field(default="")  # Selected persona or target segment
    format: str = Field(default="General") 
    csvData: str | None = Field(default=None) # Raw data for behavioral clustering

    # Brand & Aesthetic Logic
    toneMode: str = Field(default="preset")
    tonePreset: str = Field(default="Professional")
    toneSampleText: str | None = Field(default=None)
    toneFileBase64: str | None = Field(default=None)

    colorMode: str = Field(default="preset")
    colorPreset: str = Field(default="Vibrant & Modern")
    colorImageBase64: str | None = Field(default=None)

    # AI Generarted Output
    generated_copy: str | None = Field(default=None)
    image_url: str | None = Field(default=None)
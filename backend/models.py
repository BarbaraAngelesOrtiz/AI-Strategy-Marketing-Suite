from typing import Optional
from sqlmodel import Field, SQLModel

"""
Data model for marketing campaigns.
Synchronized with the React frontend formData structure to support
the unified Campaign Copilot single-screen flow.
"""
class Campaign(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)

    # Core Campaign Metadata
    productName: str = Field(default="")
    csvData: Optional[str] = Field(default=None)
    key_description: str = Field(default="")
    occasion: str = Field(default="")
    strategicGoal: str = Field(default="Conversion / Sales")
    targetAudience: str = Field(default="")
    format: str = Field(default="Social Media Ad (FB/IG)")
    textOverlay: str = Field(default="")
    customImagePrompt: str = Field(default="")

    # Brand & Voice Logic
    voiceMode: str = Field(default="preset")
    voicePreset: str = Field(default="Professional")
    voiceSampleText: Optional[str] = Field(default=None)
    voiceFileBase64: Optional[str] = Field(default=None)

    colorMode: str = Field(default="preset")
    colorPreset: str = Field(default="Vibrant & Modern")
    colorImageBase64: Optional[str] = Field(default=None)

    # AI Generated Output
    generated_copy: Optional[str] = Field(default=None)
    image_url: Optional[str] = Field(default=None)
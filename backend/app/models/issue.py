from pydantic import BaseModel, Field
from typing import Optional, List
from enum import Enum

class IssueCategory(str, Enum):
    pothole = "pothole"
    water_leakage = "water_leakage"
    streetlight = "streetlight"
    waste_management = "waste_management"
    road_damage = "road_damage"
    drainage = "drainage"
    other = "other"

class IssueSeverity(str, Enum):
    low = "low"
    medium = "medium"
    high = "high"
    critical = "critical"

class AIAnalysisResponse(BaseModel):
    title: str = Field(description="A short, clear title for the issue")
    description: str = Field(description="A detailed description of the problem seen in the image")
    category: IssueCategory = Field(description="The category of the issue")
    severity: IssueSeverity = Field(description="The severity level of the issue")
    confidence: float = Field(description="AI confidence score between 0.0 and 1.0", ge=0.0, le=1.0)

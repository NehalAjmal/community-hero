import google.generativeai as genai
from app.config import settings
from PIL import Image
import io
import json
from fastapi import HTTPException, status
from app.models.issue import AIAnalysisResponse

# Initialize Gemini
genai.configure(api_key=settings.GEMINI_API_KEY)
model = genai.GenerativeModel("gemini-2.5-flash")

def analyze_issue_image(image_bytes: bytes) -> AIAnalysisResponse:
    try:
        img = Image.open(io.BytesIO(image_bytes))
        
        prompt = """
        Analyze this image of a community or civic issue (like a pothole, broken streetlight, trash, etc).
        Extract the following information and return ONLY a valid JSON object matching this schema:
        {
            "title": "Short title of the issue",
            "description": "Detailed description of what is visible",
            "category": "One of: pothole, water_leakage, streetlight, waste_management, road_damage, drainage, other",
            "severity": "One of: low, medium, high, critical",
            "confidence": A float between 0.0 and 1.0 representing how confident you are in this analysis
        }
        """
        
        response = model.generate_content([prompt, img])
        
        # Clean the response text to extract just the JSON
        response_text = response.text
        if "```json" in response_text:
            response_text = response_text.split("```json")[1].split("```")[0]
        elif "```" in response_text:
            response_text = response_text.split("```")[1].split("```")[0]
            
        response_text = response_text.strip()
        
        parsed_data = json.loads(response_text)
        return AIAnalysisResponse(**parsed_data)
        
    except Exception as e:
        # Fallback response if AI fails or formatting is weird
        print(f"Gemini analysis failed: {str(e)}")
        return AIAnalysisResponse(
            title="Unable to analyze image",
            description="Please provide details manually.",
            category="other",
            severity="medium",
            confidence=0.0
        )

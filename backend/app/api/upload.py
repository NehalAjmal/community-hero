from fastapi import APIRouter, UploadFile, File, Depends, HTTPException, status, Form
from app.dependencies import get_current_user
from app.utils.image_utils import compress_image, validate_image_file
from app.services.storage_service import upload_image_to_supabase
from app.services.gemini_service import analyze_issue_image
from app.utils.response_utils import success_response
from app.config import settings

router = APIRouter(prefix="/upload", tags=["upload"])

@router.post("/image")
async def upload_image(
    image: UploadFile = File(...),
    analyze: bool = Form(False),
    current_user: dict = Depends(get_current_user)
):
    # Read file completely
    image_bytes = await image.read()
    
    try:
        # Validate file
        validate_image_file(
            content_type=image.content_type, 
            size_bytes=len(image_bytes),
            max_mb=settings.MAX_IMAGE_SIZE_MB
        )
        
        # Compress image (max 1MB)
        compressed_bytes = compress_image(image_bytes, max_mb=1)
        
        # Upload
        url = upload_image_to_supabase(
            image_bytes=compressed_bytes,
            filename=image.filename or "upload.jpg",
            user_id=current_user["id"]
        )
        
        response_data = {"url": url}
        
        # Optionally run Gemini AI Analysis
        if analyze:
            analysis = analyze_issue_image(compressed_bytes)
            response_data["analysis"] = analysis.model_dump()
            
        return success_response(data=response_data, message="Image uploaded successfully")
    except ValueError as ve:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(ve))
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e))

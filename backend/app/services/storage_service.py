import uuid
from supabase import create_client
from app.config import settings
from fastapi import HTTPException, status

def upload_image_to_supabase(image_bytes: bytes, filename: str, user_id: str) -> str:
    try:
        # Create a fresh client to guarantee it uses service_role and bypasses RLS
        client = create_client(settings.SUPABASE_URL, settings.SUPABASE_SERVICE_ROLE_KEY)
        
        # Create a unique path: user_id/uuid-filename
        unique_filename = f"{user_id}/{uuid.uuid4()}-{filename}"
        
        # Upload to Supabase Storage
        result = client.storage.from_("issue-images").upload(
            file=image_bytes,
            path=unique_filename,
            file_options={"content-type": "image/jpeg"}
        )
        
        # Get public URL
        public_url = client.storage.from_("issue-images").get_public_url(unique_filename)
        return public_url
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to upload image: {str(e)}"
        )

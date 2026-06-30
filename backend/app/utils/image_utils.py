from io import BytesIO
from PIL import Image

def compress_image(image_bytes: bytes, max_mb: int = 1) -> bytes:
    max_bytes = max_mb * 1024 * 1024
    if len(image_bytes) <= max_bytes:
        return image_bytes

    try:
        img = Image.open(BytesIO(image_bytes))
        
        # Convert RGBA to RGB (useful for JPEGs)
        if img.mode in ("RGBA", "P"):
            img = img.convert("RGB")
            
        quality = 90
        output = BytesIO()
        img.save(output, format="JPEG", quality=quality)
        
        # Iteratively reduce quality if still too large
        while output.tell() > max_bytes and quality > 10:
            quality -= 10
            output = BytesIO()
            img.save(output, format="JPEG", quality=quality)
            
        return output.getvalue()
    except Exception as e:
        raise ValueError(f"Failed to compress image: {str(e)}")

def validate_image_file(content_type: str, size_bytes: int, max_mb: int = 5):
    if not content_type.startswith("image/"):
        raise ValueError("File must be an image")
        
    max_bytes = max_mb * 1024 * 1024
    if size_bytes > max_bytes:
        raise ValueError(f"Image too large. Maximum allowed is {max_mb}MB")

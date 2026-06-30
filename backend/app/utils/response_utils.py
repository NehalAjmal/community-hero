from fastapi.responses import JSONResponse
from fastapi import status

def success_response(data: any = None, message: str = "Success", status_code: int = status.HTTP_200_OK):
    return JSONResponse(
        status_code=status_code,
        content={"success": True, "data": data, "message": message}
    )

def error_response(message: str, status_code: int = status.HTTP_400_BAD_REQUEST):
    return JSONResponse(
        status_code=status_code,
        content={"success": False, "data": None, "message": message}
    )

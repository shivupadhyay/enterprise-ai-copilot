
from fastapi import APIRouter, Depends
from fastapi.responses import StreamingResponse

from app.schemas.chat import ChatRequest
from app.services.llm_services import stream_response
from app.core.auth_dependencies import get_current_user


router = APIRouter(
    prefix="/api/chat",
    tags=["Chat"]
)


@router.post("")
async def send_message(
    request: ChatRequest,
    current_user=Depends(get_current_user)
):
    return StreamingResponse(
        stream_response(request.message),
        media_type="text/plain; charset=utf-8"
    )

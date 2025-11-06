from fastapi import APIRouter, Depends
from app.core.deps import get_current_active_user
from typing import List

router = APIRouter(prefix="/notifications", tags=["notifications"])

@router.get("/", response_model=List[str])
def get_notifications(user=Depends(get_current_active_user)):
    return ["Notificação de exemplo 1", "Notificação de exemplo 2"]

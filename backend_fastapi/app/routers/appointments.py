from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.schemas.user import UserOut
from app.core.deps import get_db, get_current_active_user
from typing import List

router = APIRouter(prefix="/appointments", tags=["appointments"])

@router.get("/", response_model=List[UserOut])
def list_appointments(db: Session = Depends(get_db), user=Depends(get_current_active_user)):
    # Exemplo: retornar todos os agendamentos (ajuste para seu schema real)
    return []

@router.post("/", response_model=UserOut)
def create_appointment(appointment_in: UserOut, db: Session = Depends(get_db), user=Depends(get_current_active_user)):
    # Exemplo: criar agendamento (ajuste para seu schema real)
    return appointment_in

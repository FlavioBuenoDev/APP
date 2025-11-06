from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.schemas.user import UserOut
from app.models.user import User
from app.core.deps import get_db, get_current_admin_user
from typing import List

router = APIRouter(prefix="/admin", tags=["admin"])

@router.get("/users", response_model=List[UserOut])
def list_users(db: Session = Depends(get_db), user=Depends(get_current_admin_user)):
    return db.query(User).all()

@router.delete("/user/{user_id}")
def delete_user(user_id: int, db: Session = Depends(get_db), user=Depends(get_current_admin_user)):
    user_obj = db.query(User).filter(User.id == user_id).first()
    if not user_obj:
        raise HTTPException(status_code=404, detail="Usuário não encontrado.")
    db.delete(user_obj)
    db.commit()
    return {"detail": "Usuário removido."}

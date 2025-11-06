from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.schemas.user import UserOut
from app.models.user import User
from app.core.deps import get_db, get_current_active_user, get_current_admin_user
from typing import List

router = APIRouter(prefix="/professionals", tags=["professionals"])

@router.get("/", response_model=List[UserOut])
def list_professionals(db: Session = Depends(get_db), user=Depends(get_current_active_user)):
    return db.query(User).filter(User.is_professional == True).all()

@router.post("/", response_model=UserOut)
def create_professional(user_in: UserOut, db: Session = Depends(get_db), user=Depends(get_current_admin_user)):
    user_obj = User(**user_in.dict(), is_professional=True)
    db.add(user_obj)
    db.commit()
    db.refresh(user_obj)
    return user_obj

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.schemas.service import ServiceCreate, ServiceOut
from app.models.service import Service
from app.core.database import get_db
from app.core.deps import get_current_admin_user, get_current_active_user
from typing import List

router = APIRouter(prefix="/services", tags=["services"])

@router.get("/", response_model=List[ServiceOut])
def list_services(db: Session = Depends(get_db), user=Depends(get_current_active_user)):
    return db.query(Service).all()

@router.post("/", response_model=ServiceOut)
def create_service(service_in: ServiceCreate, db: Session = Depends(get_db), user=Depends(get_current_admin_user)):
    service = Service(**service_in.dict())
    db.add(service)
    db.commit()
    db.refresh(service)
    return service

@router.put("/{service_id}", response_model=ServiceOut)
def update_service(service_id: int, service_in: ServiceCreate, db: Session = Depends(get_db), user=Depends(get_current_admin_user)):
    service = db.query(Service).filter(Service.id == service_id).first()
    if not service:
        raise HTTPException(status_code=404, detail="Serviço não encontrado.")
    for key, value in service_in.dict().items():
        setattr(service, key, value)
    db.commit()
    db.refresh(service)
    return service

@router.delete("/{service_id}")
def delete_service(service_id: int, db: Session = Depends(get_db), user=Depends(get_current_admin_user)):
    service = db.query(Service).filter(Service.id == service_id).first()
    if not service:
        raise HTTPException(status_code=404, detail="Serviço não encontrado.")
    db.delete(service)
    db.commit()
    return {"detail": "Serviço removido."}

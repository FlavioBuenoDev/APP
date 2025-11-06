from sqlalchemy import Column, Integer, String, Numeric
from app.core.database import Base

class Service(Base):
    __tablename__ = "services"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    description = Column(String)
    price = Column(Numeric(10,2), nullable=False)

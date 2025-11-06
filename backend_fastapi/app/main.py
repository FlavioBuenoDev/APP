from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import auth, users, services, professionals, appointments, admin, notifications

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(users.router)
app.include_router(services.router)
app.include_router(professionals.router)
app.include_router(appointments.router)
app.include_router(admin.router)
app.include_router(notifications.router)

@app.get("/")
def root():
    return {"message": "API de Agendamento FastAPI rodando!"}

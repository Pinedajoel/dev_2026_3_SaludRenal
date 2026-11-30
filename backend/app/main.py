from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.v1.endpoints.caso import router as caso_router
from app.api.v1.endpoints.consulta import router as consulta_router
from app.database import Base, engine


Base.metadata.create_all(bind=engine)

app = FastAPI(title="VidaRenal - CRUD Casos Clínicos")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/salud")
def salud():
    return {"estado": "ok"}


app.include_router(
    caso_router, prefix="/api/v1/casos", tags=["Casos de estudio"]
)
app.include_router(
    consulta_router, prefix="/api/v1/casos", tags=["Consultas de paciente"]
)
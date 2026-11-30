from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.caso import (
    CasoEstudioCreate,
    CasoEstudioUpdate,
    CasoEstudioOut,
    ExamenCreate,
    ExamenOut,
    PreguntaCreate,
    PreguntaOut,
    EvaluacionIn,
    EvaluacionOut,
)
from app.crud import caso as crud_caso

router = APIRouter()


# ---------- Casos de estudio ----------
@router.post(
    "/estudio/",
    response_model=CasoEstudioOut,
    status_code=status.HTTP_201_CREATED,
)
def crear_caso_estudio(caso: CasoEstudioCreate, db: Session = Depends(get_db)):
    return crud_caso.create_caso_estudio(db=db, caso=caso)


@router.get("/estudio/", response_model=List[CasoEstudioOut])
def listar_casos_estudio(
        skip: int = 0, limit: int = 100, db: Session = Depends(get_db)
):
    return crud_caso.get_casos_estudio(db=db, skip=skip, limit=limit)


@router.get("/estudio/{caso_id}", response_model=CasoEstudioOut)
def obtener_caso_estudio(caso_id: int, db: Session = Depends(get_db)):
    db_caso = crud_caso.get_caso_estudio(db=db, caso_id=caso_id)
    if not db_caso:
        raise HTTPException(
            status_code=404, detail="Caso de estudio no encontrado"
        )
    return db_caso


@router.put("/estudio/{caso_id}", response_model=CasoEstudioOut)
def actualizar_caso_estudio(
        caso_id: int, caso: CasoEstudioUpdate, db: Session = Depends(get_db)
):
    db_caso = crud_caso.update_caso_estudio(
        db=db, caso_id=caso_id, caso_in=caso
    )
    if not db_caso:
        raise HTTPException(
            status_code=404,
            detail="Caso de estudio no encontrado para actualizar",
        )
    return db_caso


@router.delete("/estudio/{caso_id}", status_code=status.HTTP_204_NO_CONTENT)
def eliminar_caso_estudio(caso_id: int, db: Session = Depends(get_db)):
    db_caso = crud_caso.delete_caso_estudio(db=db, caso_id=caso_id)
    if not db_caso:
        raise HTTPException(
            status_code=404,
            detail="Caso de estudio no encontrado para eliminar",
        )
    return None


# ---------- Examenes de un caso ----------
@router.post(
    "/estudio/{caso_id}/examenes/",
    response_model=ExamenOut,
    status_code=status.HTTP_201_CREATED,
)
def crear_examen(
        caso_id: int, examen: ExamenCreate, db: Session = Depends(get_db)
):
    db_examen = crud_caso.create_examen(db=db, caso_id=caso_id, examen=examen)
    if not db_examen:
        raise HTTPException(
            status_code=404, detail="Caso de estudio no encontrado"
        )
    return db_examen


@router.get("/estudio/{caso_id}/examenes/", response_model=List[ExamenOut])
def listar_examenes(caso_id: int, db: Session = Depends(get_db)):
    return crud_caso.get_examenes_caso(db=db, caso_id=caso_id)


# ---------- Preguntas de un caso (con sus opciones) ----------
@router.post(
    "/estudio/{caso_id}/preguntas/",
    response_model=PreguntaOut,
    status_code=status.HTTP_201_CREATED,
)
def crear_pregunta(
        caso_id: int, pregunta: PreguntaCreate, db: Session = Depends(get_db)
):
    db_pregunta = crud_caso.create_pregunta(
        db=db, caso_id=caso_id, pregunta=pregunta
    )
    if not db_pregunta:
        raise HTTPException(
            status_code=404, detail="Caso de estudio no encontrado"
        )
    return db_pregunta


@router.get("/estudio/{caso_id}/preguntas/", response_model=List[PreguntaOut])
def listar_preguntas(caso_id: int, db: Session = Depends(get_db)):
    return crud_caso.get_preguntas_caso(db=db, caso_id=caso_id)


# ---------- Evaluar un caso (version actual; se reemplaza en el paso 3) ----------
@router.post("/estudio/{caso_id}/evaluar", response_model=EvaluacionOut)
def evaluar_caso_estudio(
        caso_id: int, datos: EvaluacionIn, db: Session = Depends(get_db)
):
    resultado = crud_caso.evaluar_caso(
        db=db, caso_id=caso_id, elegidos=datos.examenes_elegidos
    )
    if not resultado:
        raise HTTPException(
            status_code=404, detail="Caso de estudio no encontrado"
        )
    return resultado


# ---------- Siguiente caso ----------
@router.get("/estudio/{caso_id}/siguiente", response_model=CasoEstudioOut)
def obtener_siguiente_caso(caso_id: int, db: Session = Depends(get_db)):
    siguiente = crud_caso.get_siguiente_caso(db=db, caso_id=caso_id)
    if not siguiente:
        raise HTTPException(
            status_code=404, detail="No hay casos de estudio registrados"
        )
    return siguiente

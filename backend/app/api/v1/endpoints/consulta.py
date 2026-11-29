from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.caso import (
    ConsultaPacienteCreate,
    ConsultaPacienteUpdate,
    ConsultaPacienteOut,
)
from app.crud import caso as crud_caso

router = APIRouter()


@router.post(
    "/consulta/",
    response_model=ConsultaPacienteOut,
    status_code=status.HTTP_201_CREATED,
)
def crear_consulta_paciente(
    consulta: ConsultaPacienteCreate, db: Session = Depends(get_db)
):
    return crud_caso.create_consulta_paciente(db=db, consulta=consulta)


@router.get("/consulta/", response_model=List[ConsultaPacienteOut])
def listar_consultas_paciente(
    skip: int = 0, limit: int = 100, db: Session = Depends(get_db)
):
    return crud_caso.get_consultas_paciente(db=db, skip=skip, limit=limit)


@router.get("/consulta/{consulta_id}", response_model=ConsultaPacienteOut)
def obtener_consulta_paciente(consulta_id: int, db: Session = Depends(get_db)):
    db_consulta = crud_caso.get_consulta_paciente(
        db=db, consulta_id=consulta_id
    )
    if not db_consulta:
        raise HTTPException(
            status_code=404, detail="Consulta de paciente no encontrada"
        )
    return db_consulta


@router.put("/consulta/{consulta_id}", response_model=ConsultaPacienteOut)
def actualizar_consulta_paciente(
    consulta_id: int,
    consulta: ConsultaPacienteUpdate,
    db: Session = Depends(get_db),
):
    db_consulta = crud_caso.update_consulta_paciente(
        db=db, consulta_id=consulta_id, consulta_in=consulta
    )
    if not db_consulta:
        raise HTTPException(
            status_code=404,
            detail="Consulta de paciente no encontrada para actualizar",
        )
    return db_consulta


@router.delete("/consulta/{consulta_id}", status_code=status.HTTP_204_NO_CONTENT)
def eliminar_consulta_paciente(consulta_id: int, db: Session = Depends(get_db)):
    db_consulta = crud_caso.delete_consulta_paciente(
        db=db, consulta_id=consulta_id
    )
    if not db_consulta:
        raise HTTPException(
            status_code=404,
            detail="Consulta de paciente no encontrada para eliminar",
        )
    return None
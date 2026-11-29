from datetime import datetime
from typing import List, Optional
from pydantic import BaseModel, ConfigDict


# ---------- Examen ----------
class ExamenCreate(BaseModel):
    nombre: str
    imagen: Optional[str] = None
    resultado: Optional[str] = None
    es_correcto: bool = False


class ExamenOut(BaseModel):

    id: int
    caso_id: int
    nombre: str
    imagen: Optional[str] = None

    model_config = ConfigDict(from_attributes=True)


# ---------- Caso de estudio ----------
class CasoEstudioBase(BaseModel):
    titulo: str
    descripcion_clinica: str
    antecedentes: Optional[str] = None
    signos_sintomas: Optional[str] = None
    pregunta: str
    opcion_correcta: str
    explicacion: Optional[str] = None
    prevencion: Optional[str] = None


class CasoEstudioCreate(CasoEstudioBase):
    pass


class CasoEstudioUpdate(BaseModel):
    titulo: Optional[str] = None
    descripcion_clinica: Optional[str] = None
    antecedentes: Optional[str] = None
    signos_sintomas: Optional[str] = None
    pregunta: Optional[str] = None
    opcion_correcta: Optional[str] = None
    explicacion: Optional[str] = None
    prevencion: Optional[str] = None


class CasoEstudioOut(CasoEstudioBase):
    id: int
    examenes: List[ExamenOut] = []

    model_config = ConfigDict(from_attributes=True)


# ---------- Consulta de paciente ----------
class ConsultaPacienteCreate(BaseModel):
    paciente_id: str
    sintomas_o_dolor: str
    nombre_archivo_examen: Optional[str] = None


class ConsultaPacienteUpdate(BaseModel):
    paciente_id: Optional[str] = None
    sintomas_o_dolor: Optional[str] = None
    nombre_archivo_examen: Optional[str] = None
    orientacion_preliminar: Optional[str] = None


class ConsultaPacienteOut(BaseModel):
    id: int
    paciente_id: str
    sintomas_o_dolor: str
    nombre_archivo_examen: Optional[str] = None
    orientacion_preliminar: Optional[str] = None
    advertencia_medica: str
    fecha_registro: datetime

    model_config = ConfigDict(from_attributes=True)

    def create_examen(db: Session, caso_id: int, examen: ExamenCreate):
        db_caso = get_caso_estudio(db, caso_id)
        if not db_caso:
            return None
        db_examen = Examen(**examen.model_dump(), caso_id=caso_id)
        db.add(db_examen)
        db.commit()
        db.refresh(db_examen)
        return db_examen

    def get_examenes_caso(db: Session, caso_id: int):
        return db.query(Examen).filter(Examen.caso_id == caso_id).all()
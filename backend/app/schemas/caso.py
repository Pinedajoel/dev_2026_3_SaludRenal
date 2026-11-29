from datetime import datetime
from typing import Optional
from pydantic import BaseModel, ConfigDict


# ---------- Caso de estudio ----------
class CasoEstudioBase(BaseModel):
    titulo: str
    descripcion_clinica: str
    pregunta: str
    opcion_correcta: str
    explicacion: Optional[str] = None


class CasoEstudioCreate(CasoEstudioBase):
    pass


class CasoEstudioUpdate(BaseModel):
    titulo: Optional[str] = None
    descripcion_clinica: Optional[str] = None
    pregunta: Optional[str] = None
    opcion_correcta: Optional[str] = None
    explicacion: Optional[str] = None


class CasoEstudioOut(CasoEstudioBase):
    id: int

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
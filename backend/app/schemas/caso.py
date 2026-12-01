from datetime import datetime
from typing import List, Optional
from pydantic import BaseModel, ConfigDict


# ---------- Opcion ----------
class OpcionCreate(BaseModel):
    letra: str
    texto: str
    es_correcta: bool = False
    retroalimentacion: Optional[str] = None


class OpcionOut(BaseModel):
    # No incluye es_correcta ni retroalimentacion: el estudiante no debe verlas antes de responder
    id: int
    letra: str
    texto: str

    model_config = ConfigDict(from_attributes=True)


# ---------- Pregunta ----------
class PreguntaCreate(BaseModel):
    orden: int = 1
    enunciado: str
    imagen: Optional[str] = None
    opciones: List[OpcionCreate] = []


class PreguntaOut(BaseModel):
    id: int
    caso_id: int
    orden: int
    enunciado: str
    imagen: Optional[str] = None
    opciones: List[OpcionOut] = []

    model_config = ConfigDict(from_attributes=True)


# ---------- Examen ----------
class ExamenCreate(BaseModel):
    nombre: str
    imagen: Optional[str] = None
    resultado: Optional[str] = None
    es_correcto: bool = False  # ya no se usa


class ExamenOut(BaseModel):
    id: int
    caso_id: int
    nombre: str
    imagen: Optional[str] = None
    resultado: Optional[str] = None

    model_config = ConfigDict(from_attributes=True)


# ---------- Caso de estudio ----------
class CasoEstudioBase(BaseModel):
    titulo: str
    descripcion_clinica: str
    antecedentes: Optional[str] = None
    signos_sintomas: Optional[str] = None
    dificultad: int = 1
    pregunta: Optional[str] = None  # campo viejo, ya no se usa
    opcion_correcta: Optional[str] = None  # campo viejo, ya no se usa
    explicacion: Optional[str] = None
    prevencion: Optional[str] = None


class CasoEstudioCreate(CasoEstudioBase):
    pass


class CasoEstudioUpdate(BaseModel):
    titulo: Optional[str] = None
    descripcion_clinica: Optional[str] = None
    antecedentes: Optional[str] = None
    signos_sintomas: Optional[str] = None
    dificultad: Optional[int] = None
    pregunta: Optional[str] = None
    opcion_correcta: Optional[str] = None
    explicacion: Optional[str] = None
    prevencion: Optional[str] = None


class CasoEstudioOut(CasoEstudioBase):
    id: int
    examenes: List[ExamenOut] = []
    preguntas: List[PreguntaOut] = []

    model_config = ConfigDict(from_attributes=True)


# ---------- Evaluacion ----------
class RespuestaIn(BaseModel):
    pregunta_id: int
    opcion_id: int


class EvaluacionIn(BaseModel):
    respuestas: List[RespuestaIn]


class ResultadoPregunta(BaseModel):
    pregunta_id: int
    enunciado: str
    es_correcta: bool
    opcion_elegida_id: Optional[int] = None
    retroalimentacion_elegida: Optional[str] = None
    opcion_correcta_id: Optional[int] = None
    retroalimentacion_correcta: Optional[str] = None


class EvaluacionOut(BaseModel):
    puntaje: int
    aprobado: bool
    correctas: int
    total: int
    mensaje: str
    explicacion: Optional[str] = None
    prevencion: Optional[str] = None
    resultados: List[ResultadoPregunta] = []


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

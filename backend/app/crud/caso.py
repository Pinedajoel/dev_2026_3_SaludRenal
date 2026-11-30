from sqlalchemy.orm import Session
from app.models.caso import CasoEstudio, ConsultaPaciente, Examen, Pregunta, Opcion
from app.schemas.caso import (
    CasoEstudioCreate,
    CasoEstudioUpdate,
    ConsultaPacienteCreate,
    ConsultaPacienteUpdate,
    ExamenCreate,
    PreguntaCreate,
)


# ---------- Casos de estudio ----------
def get_caso_estudio(db: Session, caso_id: int):
    return db.query(CasoEstudio).filter(CasoEstudio.id == caso_id).first()


def get_casos_estudio(db: Session, skip: int = 0, limit: int = 100):
    return db.query(CasoEstudio).offset(skip).limit(limit).all()


def create_caso_estudio(db: Session, caso: CasoEstudioCreate):
    db_caso = CasoEstudio(**caso.model_dump())
    db.add(db_caso)
    db.commit()
    db.refresh(db_caso)
    return db_caso


def update_caso_estudio(
        db: Session, caso_id: int, caso_in: CasoEstudioUpdate
):
    db_caso = get_caso_estudio(db, caso_id)
    if not db_caso:
        return None
    update_data = caso_in.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_caso, key, value)
    db.commit()
    db.refresh(db_caso)
    return db_caso


def delete_caso_estudio(db: Session, caso_id: int):
    db_caso = get_caso_estudio(db, caso_id)
    if db_caso:
        db.delete(db_caso)
        db.commit()
    return db_caso


# ---------- Consultas de paciente ----------
def get_consulta_paciente(db: Session, consulta_id: int):
    return (
        db.query(ConsultaPaciente)
        .filter(ConsultaPaciente.id == consulta_id)
        .first()
    )


def get_consultas_paciente(db: Session, skip: int = 0, limit: int = 100):
    return db.query(ConsultaPaciente).offset(skip).limit(limit).all()


def create_consulta_paciente(db: Session, consulta: ConsultaPacienteCreate):
    db_consulta = ConsultaPaciente(**consulta.model_dump())
    db.add(db_consulta)
    db.commit()
    db.refresh(db_consulta)
    return db_consulta


def update_consulta_paciente(
        db: Session, consulta_id: int, consulta_in: ConsultaPacienteUpdate
):
    db_consulta = get_consulta_paciente(db, consulta_id)
    if not db_consulta:
        return None
    update_data = consulta_in.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_consulta, key, value)
    db.commit()
    db.refresh(db_consulta)
    return db_consulta


def delete_consulta_paciente(db: Session, consulta_id: int):
    db_consulta = get_consulta_paciente(db, consulta_id)
    if db_consulta:
        db.delete(db_consulta)
        db.commit()
    return db_consulta


# ---------- Examenes ----------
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


# ---------- Preguntas y opciones ----------
def create_pregunta(db: Session, caso_id: int, pregunta: PreguntaCreate):
    db_caso = get_caso_estudio(db, caso_id)
    if not db_caso:
        return None
    datos = pregunta.model_dump(exclude={"opciones"})
    db_pregunta = Pregunta(**datos, caso_id=caso_id)
    db_pregunta.opciones = [Opcion(**o.model_dump()) for o in pregunta.opciones]
    db.add(db_pregunta)
    db.commit()
    db.refresh(db_pregunta)
    return db_pregunta


def get_preguntas_caso(db: Session, caso_id: int):
    return (
        db.query(Pregunta)
        .filter(Pregunta.caso_id == caso_id)
        .order_by(Pregunta.orden)
        .all()
    )


# ---------- Evaluar un caso (version actual; se reemplaza en el paso 3) ----------
def evaluar_caso(db: Session, caso_id: int, elegidos: list):
    db_caso = get_caso_estudio(db, caso_id)
    if not db_caso:
        return None

    examenes = get_examenes_caso(db, caso_id)
    validos = {e.id for e in examenes}
    correctos = {e.id for e in examenes if e.es_correcto}
    elegidos = set(elegidos) & validos

    aciertos = len(elegidos & correctos)
    errores = len(elegidos - correctos)

    if correctos:
        puntaje = round(100 * (aciertos - errores) / len(correctos))
    else:
        puntaje = 0
    puntaje = max(0, min(100, puntaje))

    if puntaje == 100:
        mensaje = "¡Excelente! Elegiste todos los exámenes correctos."
    elif puntaje >= 60:
        mensaje = "Vas bien, pero faltaron exámenes o elegiste alguno innecesario."
    else:
        mensaje = "Revisa tu elección: faltaron exámenes importantes."

    return {
        "puntaje": puntaje,
        "mensaje": mensaje,
        "explicacion": db_caso.explicacion,
        "prevencion": db_caso.prevencion,
    }


# ---------- Siguiente caso ----------
def get_siguiente_caso(db: Session, caso_id: int):
    siguiente = (
        db.query(CasoEstudio)
        .filter(CasoEstudio.id > caso_id)
        .order_by(CasoEstudio.id)
        .first()
    )
    if not siguiente:
        siguiente = db.query(CasoEstudio).order_by(CasoEstudio.id).first()
    return siguiente


# ---------- Alias (los usa crud/__init__.py) ----------
def get_caso(db: Session, caso_id: int):
    return get_caso_estudio(db, caso_id)


def get_casos(db: Session, skip: int = 0, limit: int = 100):
    return get_casos_estudio(db, skip, limit)


def create_caso(db: Session, caso: CasoEstudioCreate):
    return create_caso_estudio(db, caso)


def update_caso(db: Session, caso_id: int, caso_in):
    return update_caso_estudio(db, caso_id, caso_in)


def delete_caso(db: Session, caso_id: int):
    return delete_caso_estudio(db, caso_id)

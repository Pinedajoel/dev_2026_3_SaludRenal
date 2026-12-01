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


# ---------- Evaluar un caso ----------
def evaluar_caso(db: Session, caso_id: int, respuestas: list):
    db_caso = get_caso_estudio(db, caso_id)
    if not db_caso:
        return None

    preguntas = get_preguntas_caso(db, caso_id)
    # pregunta_id -> opcion_id elegida (si se repite, gana la ultima)
    elegidas = {r.pregunta_id: r.opcion_id for r in respuestas}

    resultados = []
    correctas = 0
    for p in preguntas:
        opcion_elegida = next(
            (o for o in p.opciones if o.id == elegidas.get(p.id)), None
        )
        opcion_correcta = next((o for o in p.opciones if o.es_correcta), None)
        acierto = opcion_elegida is not None and opcion_elegida.es_correcta
        if acierto:
            correctas += 1
        resultados.append(
            {
                "pregunta_id": p.id,
                "enunciado": p.enunciado,
                "es_correcta": acierto,
                "opcion_elegida_id": opcion_elegida.id if opcion_elegida else None,
                "retroalimentacion_elegida": (
                    opcion_elegida.retroalimentacion if opcion_elegida else None
                ),
                "opcion_correcta_id": opcion_correcta.id if opcion_correcta else None,
                "retroalimentacion_correcta": (
                    opcion_correcta.retroalimentacion if opcion_correcta else None
                ),
            }
        )

    total = len(preguntas)
    incorrectas = total - correctas
    puntaje = round(100 * correctas / total) if total else 0
    # Regla de medicina: mas del 30% de respuestas incorrectas reprueba el caso
    aprobado = total > 0 and incorrectas * 100 <= 30 * total

    if total == 0:
        mensaje = "Este caso todavía no tiene preguntas."
    elif aprobado:
        mensaje = "Caso aprobado. Revisa la explicación de cada pregunta."
    else:
        mensaje = "Caso reprobado: más del 30% de las respuestas fueron incorrectas."

    return {
        "puntaje": puntaje,
        "aprobado": aprobado,
        "correctas": correctas,
        "total": total,
        "mensaje": mensaje,
        "explicacion": db_caso.explicacion,
        "prevencion": db_caso.prevencion,
        "resultados": resultados,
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

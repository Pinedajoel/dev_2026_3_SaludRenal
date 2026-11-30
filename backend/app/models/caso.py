from sqlalchemy import Column, Integer, String, DateTime, Boolean, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database import Base


class CasoEstudio(Base):
    __tablename__ = "casos_estudio"

    id = Column(Integer, primary_key=True, index=True)
    titulo = Column(String, index=True)
    descripcion_clinica = Column(String)
    antecedentes = Column(String, nullable=True)
    signos_sintomas = Column(String, nullable=True)
    dificultad = Column(Integer, default=1)  # 1 = facil, 2 = medio, 3 = dificil
    # Campos viejos (ya no se usan; las preguntas ahora van en la tabla Pregunta)
    pregunta = Column(String, nullable=True)
    opcion_correcta = Column(String, nullable=True)
    explicacion = Column(String, nullable=True)
    prevencion = Column(String, nullable=True)

    examenes = relationship(
        "Examen", back_populates="caso", cascade="all, delete-orphan"
    )
    preguntas = relationship(
        "Pregunta",
        back_populates="caso",
        cascade="all, delete-orphan",
        order_by="Pregunta.orden",
    )


class Examen(Base):
    __tablename__ = "examenes"

    id = Column(Integer, primary_key=True, index=True)
    caso_id = Column(Integer, ForeignKey("casos_estudio.id"))
    nombre = Column(String)
    imagen = Column(String, nullable=True)
    resultado = Column(String, nullable=True)
    es_correcto = Column(Boolean, default=False)  # ya no se usa

    caso = relationship("CasoEstudio", back_populates="examenes")


class Pregunta(Base):
    __tablename__ = "preguntas"

    id = Column(Integer, primary_key=True, index=True)
    caso_id = Column(Integer, ForeignKey("casos_estudio.id"))
    orden = Column(Integer, default=1)
    enunciado = Column(String)
    imagen = Column(String, nullable=True)

    caso = relationship("CasoEstudio", back_populates="preguntas")
    opciones = relationship(
        "Opcion",
        back_populates="pregunta",
        cascade="all, delete-orphan",
        order_by="Opcion.letra",
    )


class Opcion(Base):
    __tablename__ = "opciones"

    id = Column(Integer, primary_key=True, index=True)
    pregunta_id = Column(Integer, ForeignKey("preguntas.id"))
    letra = Column(String)  # A, B, C...
    texto = Column(String)
    es_correcta = Column(Boolean, default=False)
    retroalimentacion = Column(String, nullable=True)

    pregunta = relationship("Pregunta", back_populates="opciones")


class ConsultaPaciente(Base):
    __tablename__ = "consultas_paciente"

    id = Column(Integer, primary_key=True, index=True)
    paciente_id = Column(String, index=True)
    sintomas_o_dolor = Column(String)
    nombre_archivo_examen = Column(String, nullable=True)
    orientacion_preliminar = Column(String, nullable=True)
    advertencia_medica = Column(String, default="Aviso médico predeterminado")
    fecha_registro = Column(DateTime, default=datetime.utcnow)

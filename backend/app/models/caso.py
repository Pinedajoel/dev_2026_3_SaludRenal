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
    pregunta = Column(String)
    opcion_correcta = Column(String)
    explicacion = Column(String, nullable=True)
    prevencion = Column(String, nullable=True)

    examenes = relationship(
        "Examen", back_populates="caso", cascade="all, delete-orphan"
    )


class Examen(Base):
    __tablename__ = "examenes"

    id = Column(Integer, primary_key=True, index=True)
    caso_id = Column(Integer, ForeignKey("casos_estudio.id"))
    nombre = Column(String)
    imagen = Column(String, nullable=True)
    resultado = Column(String, nullable=True)
    es_correcto = Column(Boolean, default=False)

    caso = relationship("CasoEstudio", back_populates="examenes")


class ConsultaPaciente(Base):
    __tablename__ = "consultas_paciente"

    id = Column(Integer, primary_key=True, index=True)
    paciente_id = Column(String, index=True)
    sintomas_o_dolor = Column(String)
    nombre_archivo_examen = Column(String, nullable=True)
    orientacion_preliminar = Column(String, nullable=True)
    advertencia_medica = Column(String, default="Aviso médico predeterminado")
    fecha_registro = Column(DateTime, default=datetime.utcnow)
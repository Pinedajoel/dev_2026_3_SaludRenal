"""Carga los casos de casos.json en la base de datos.

Uso (desde la carpeta backend, con el entorno virtual activado):
    python seed_casos.py            # agrega solo los casos que no existan (por titulo)
    python seed_casos.py --reset    # BORRA todos los casos y los vuelve a cargar
"""
import json
import sys
from pathlib import Path

from app.database import Base, SessionLocal, engine
from app.models.caso import CasoEstudio, Examen, Opcion, Pregunta

RUTA_JSON = Path(__file__).parent / "casos.json"


def cargar(reset: bool = False) -> None:
    Base.metadata.create_all(bind=engine)
    casos = json.loads(RUTA_JSON.read_text(encoding="utf-8"))

    with SessionLocal() as db:
        if reset:
            for c in db.query(CasoEstudio).all():
                db.delete(c)
            db.commit()
            print("Casos anteriores borrados.")

        nuevos = 0
        for datos in casos:
            if db.query(CasoEstudio).filter_by(titulo=datos["titulo"]).first():
                print(f"Ya existe, se omite: {datos['titulo']}")
                continue

            caso = CasoEstudio(
                titulo=datos["titulo"],
                descripcion_clinica=datos["descripcion_clinica"],
                antecedentes=datos.get("antecedentes"),
                signos_sintomas=datos.get("signos_sintomas"),
                dificultad=datos.get("dificultad", 1),
                explicacion=datos.get("explicacion"),
                prevencion=datos.get("prevencion"),
            )
            caso.examenes = [Examen(**e) for e in datos.get("examenes", [])]
            for p in datos.get("preguntas", []):
                pregunta = Pregunta(
                    orden=p.get("orden", 1),
                    enunciado=p["enunciado"],
                    imagen=p.get("imagen"),
                )
                pregunta.opciones = [Opcion(**o) for o in p.get("opciones", [])]
                caso.preguntas.append(pregunta)

            db.add(caso)
            nuevos += 1
            print(f"Cargado: {datos['titulo']}")
        db.commit()
        print(f"Listo. Casos nuevos: {nuevos}. Total en la base: {db.query(CasoEstudio).count()}")


if __name__ == "__main__":
    cargar(reset="--reset" in sys.argv)

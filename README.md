# VidaRenal

Simulador de casos clínicos sobre nefropatía hipertensiva (proyecto COIL).

## Cómo correr el backend
1. Crear entorno virtual: `python -m venv .venv`
2. Activarlo: `source .venv/bin/activate`
3. Instalar dependencias: `pip install -r backend/requirements.txt`
4. Levantar el servidor: `cd backend && uvicorn app.main:app --reload`
5. Documentación: http://127.0.0.1:8000/docs
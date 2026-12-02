
const API_URL = ["localhost", "127.0.0.1"].includes(location.hostname)
  ? "http://127.0.0.1:8000/api/v1/casos"
  : "https://dev-2026-3-saludrenal.onrender.com/api/v1/casos";

async function pedirApi(ruta, opciones) {
  let resp;
  try {
    resp = await fetch(API_URL + ruta, opciones);
  } catch (e) {

    const err = new Error("Sin conexión con el servidor");
    err.sinConexion = true;
    throw err;
  }
  if (!resp.ok) {
    let detalle = "";
    try {
      detalle = (await resp.json()).detail;
    } catch (e) {
      /* la respuesta no era JSON */
    }
    throw new Error(detalle || "Error " + resp.status);
  }
  return resp.status === 204 ? null : resp.json();
}


function mensajeDeError(error) {
  if (error && error.sinConexion) {
    return "No se pudo conectar con el servidor (" + API_URL + "). " +
      "Revisa que el backend esté encendido: desde la carpeta backend, ejecuta uvicorn app.main:app --reload.";
  }
  return "El servidor respondió con un error: " + (error && error.message ? error.message : "desconocido") + ".";
}


function guardarCasoActual(id) {
  try {
    sessionStorage.setItem("caso_id", String(id));
  } catch (e) {

  }
}

function leerCasoActualId() {
  try {
    return sessionStorage.getItem("caso_id");
  } catch (e) {
    return null;
  }
}

async function obtenerCasoActual() {
  const id = leerCasoActualId();
  if (id) {
    try {
      return await pedirApi("/estudio/" + id);
    } catch (e) {

    }
  }
  const casos = await pedirApi("/estudio/");
  if (casos.length === 0) return null;
  guardarCasoActual(casos[0].id);
  return casos[0];
}


function reiniciarSesion() {
  try {
    sessionStorage.removeItem("caso_id");
    sessionStorage.removeItem("examenes_seleccionados");
  } catch (e) {
    /* nada que limpiar */
  }
}

const Api = {
  listarCasos: () => pedirApi("/estudio/"),
  obtenerCaso: (id) => pedirApi("/estudio/" + id),
  siguienteCaso: (id) => pedirApi("/estudio/" + id + "/siguiente"),
  evaluar: (id, respuestas) =>
    pedirApi("/estudio/" + id + "/evaluar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ respuestas: respuestas }),
    }),
  guardarCasoActual,
  obtenerCasoActual,
  mensajeDeError,
  reiniciarSesion,
};
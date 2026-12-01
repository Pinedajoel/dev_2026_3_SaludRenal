// Conexión con la API (FastAPI).
// Script clásico (sin módulos) para que funcione también abriendo el HTML directo.
// Uso en una página:  <script src="js/api.js"></script>  y luego  Api.obtenerCasoActual()

const API_URL = "http://127.0.0.1:8000/api/v1/casos";

async function pedirApi(ruta, opciones) {
  let resp;
  try {
    resp = await fetch(API_URL + ruta, opciones);
  } catch (e) {
    // El navegador no logró hablar con el servidor (apagado, otro puerto, bloqueado...)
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

// Texto para mostrarle al usuario cuando algo falla al hablar con la API.
function mensajeDeError(error) {
  if (error && error.sinConexion) {
    return "No se pudo conectar con el servidor (" + API_URL + "). " +
      "Revisa que el backend esté encendido: desde la carpeta backend, ejecuta uvicorn app.main:app --reload.";
  }
  return "El servidor respondió con un error: " + (error && error.message ? error.message : "desconocido") + ".";
}

// El caso que se está resolviendo se recuerda entre páginas con sessionStorage.
function guardarCasoActual(id) {
  try {
    sessionStorage.setItem("caso_id", String(id));
  } catch (e) {
    /* sin sessionStorage: se cargará el primer caso cada vez */
  }
}

function leerCasoActualId() {
  try {
    return sessionStorage.getItem("caso_id");
  } catch (e) {
    return null;
  }
}

// Devuelve el caso en curso; si no hay ninguno, toma el primero de la lista.
// Devuelve null si el servidor no tiene casos cargados.
async function obtenerCasoActual() {
  const id = leerCasoActualId();
  if (id) {
    try {
      return await pedirApi("/estudio/" + id);
    } catch (e) {
      /* el caso ya no existe: se busca otro */
    }
  }
  const casos = await pedirApi("/estudio/");
  if (casos.length === 0) return null;
  guardarCasoActual(casos[0].id);
  return casos[0];
}

// Empezar de cero (lo usa el botón "Empezar" de Inicio).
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
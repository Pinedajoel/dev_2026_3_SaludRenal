// Idiomas de la página (español / inglés).
// Cómo funciona:
//   - En el HTML, el texto fijo lleva  data-i18n="clave"  (y los aria-label, data-i18n-aria="clave").
//   - Aquí abajo están TODAS las traducciones, por clave. Para cambiar un texto, se cambia solo aquí.
//   - En JavaScript se usa  t("clave")  y  setTexto(elemento, "clave").
// Se carga ANTES de api.js:  <script src="js/i18n.js"></script>

const TEXTOS = {
  es: {
    // Navegación y comunes
    "logo.a": "Vida",
    "logo.b": "Renal",
    "nav.inicio": "Inicio",
    "nav.paciente": "Paciente",
    "nav.examenes": "Exámenes",
    "nav.resultado": "Resultado",
    "idioma.aria": "Idioma",
    "comun.reintentar": "Reintentar",
    "comun.cargando": "Cargando el caso…",
    "comun.sinCasos": "Todavía no hay casos cargados en el servidor.",
    "comun.errorCaso": "No se pudo cargar el caso.",
    "error.sinConexion": "No se pudo conectar con el servidor ({url}). Revisa que el backend esté encendido: desde la carpeta backend, ejecuta uvicorn app.main:app --reload.",
    "error.servidor": "El servidor respondió con un error: {detalle}.",
    "error.desconocido": "desconocido",

    // Inicio
    "inicio.titulo": "VidaRenal · Simulador de casos clínicos",
    "inicio.etiqueta": "Simulador de casos clínicos",
    "inicio.h1": "Diagnostica la nefropatía hipertensiva paso a paso",
    "inicio.parrafo": "Atiende a un paciente simulado, elige los exámenes que pedirías y recibe un puntaje con la explicación del caso y cómo prevenirlo.",
    "inicio.empezar": "Empezar",
    "inicio.saberMas": "Saber más",
    "hero.aria": "Ilustración anatómica de un riñón en corte, con corteza, pirámides medulares, pelvis renal, arteria, vena y uréter, junto a tarjetas de presión arterial 170 sobre 105 y creatinina elevada",
    "hero.etiqueta": "Caso clínico",
    "hero.presion": "Presión (mmHg)",
    "hero.creatinina": "Creatinina",
    "hero.elevada": "Elevada",
    "pasos.aria": "Cómo funciona",
    "paso.n1": "Paso 1",
    "paso.n2": "Paso 2",
    "paso.n3": "Paso 3",
    "paso1.titulo": "Conoce al paciente",
    "paso1.texto": "Lee la historia clínica: motivo de consulta, antecedentes, signos y síntomas.",
    "paso2.titulo": "Elige los exámenes",
    "paso2.texto": "Selecciona los estudios que solicitarías para llegar al diagnóstico.",
    "paso3.titulo": "Recibe tu resultado",
    "paso3.texto": "Responde las preguntas del caso y revisa tu puntaje, la explicación y la prevención.",

    // Paciente
    "paciente.titulo": "VidaRenal · Paciente",
    "paciente.h1": "Conoce al paciente",
    "paciente.retratoAria": "Silueta del paciente",
    "paciente.siguiente": "Siguiente: exámenes",
    "paciente.dificultad1": "Dificultad básica",
    "paciente.dificultad2": "Dificultad media",
    "paciente.dificultad3": "Dificultad alta",
    "paciente.antecedentes": "Antecedentes",
    "paciente.motivo": "Motivo de consulta",
    "paciente.signos": "Signos y síntomas",

    // Resultado
    "resultado.titulo": "VidaRenal · Resultado",
    "resultado.h1": "Tu resultado",
    "resultado.h1Preguntas": "Responde y recibe tu resultado",
    "resultado.ver": "Ver mi resultado",
    "resultado.marcadorAria": "Puntaje",
    "resultado.puntajeAria": "Puntaje: {n} de 100",
    "resultado.de100": "de 100",
    "resultado.aprobado": "¡Caso aprobado!",
    "resultado.reprobado": "Caso reprobado",
    "resultado.revisa": "Revisa la explicación de cada pregunta.",
    "resultado.correctasDe": "{c} de {n} correctas",
    "resultado.explicacion": "Explicación",
    "resultado.prevencion": "Prevención",
    "resultado.sinExplicacion": "Sin explicación para este caso.",
    "resultado.sinPrevencion": "Sin recomendaciones para este caso.",
    "resultado.detalleAria": "Detalle por pregunta",
    "resultado.revisaTitulo": "Revisa tus respuestas",
    "resultado.correcta": "Correcta",
    "resultado.incorrecta": "Incorrecta",
    "resultado.tuRespuesta": "Tu respuesta: ",
    "resultado.laCorrecta": "La correcta: ",
    "resultado.reiniciar": "Reiniciar caso",
    "resultado.siguiente": "Siguiente caso",
    "resultado.sinPreguntas": "Este caso todavía no tiene preguntas.",
    "resultado.errorEvaluar": "No se pudo calcular el resultado. Inténtalo de nuevo.",
    "resultado.errorSiguiente": "No se pudo cargar el siguiente caso.",
  },

  en: {
    // Navigation and common
    "logo.a": "Renal",
    "logo.b": "Life",
    "nav.inicio": "Home",
    "nav.paciente": "Patient",
    "nav.examenes": "Exams",
    "nav.resultado": "Result",
    "idioma.aria": "Language",
    "comun.reintentar": "Retry",
    "comun.cargando": "Loading the case…",
    "comun.sinCasos": "There are no cases loaded on the server yet.",
    "comun.errorCaso": "The case could not be loaded.",
    "error.sinConexion": "Could not connect to the server ({url}). Make sure the backend is running: from the backend folder, run uvicorn app.main:app --reload.",
    "error.servidor": "The server responded with an error: {detalle}.",
    "error.desconocido": "unknown",

    // Home
    "inicio.titulo": "RenalLife · Clinical case simulator",
    "inicio.etiqueta": "Clinical case simulator",
    "inicio.h1": "Diagnose hypertensive nephropathy step by step",
    "inicio.parrafo": "Care for a simulated patient, choose the exams you would order, and get a score with an explanation of the case and how to prevent it.",
    "inicio.empezar": "Start",
    "inicio.saberMas": "Learn more",
    "hero.aria": "Anatomical illustration of a kidney in cross-section, showing the cortex, medullary pyramids, renal pelvis, artery, vein and ureter, next to cards for blood pressure 170 over 105 and elevated creatinine",
    "hero.etiqueta": "Clinical case",
    "hero.presion": "Pressure (mmHg)",
    "hero.creatinina": "Creatinine",
    "hero.elevada": "Elevated",
    "pasos.aria": "How it works",
    "paso.n1": "Step 1",
    "paso.n2": "Step 2",
    "paso.n3": "Step 3",
    "paso1.titulo": "Meet the patient",
    "paso1.texto": "Read the clinical history: reason for the visit, medical history, signs and symptoms.",
    "paso2.titulo": "Choose the exams",
    "paso2.texto": "Select the tests you would request to reach the diagnosis.",
    "paso3.titulo": "Get your result",
    "paso3.texto": "Answer the case questions and review your score, the explanation and the prevention tips.",

    // Patient
    "paciente.titulo": "RenalLife · Patient",
    "paciente.h1": "Meet the patient",
    "paciente.retratoAria": "Patient silhouette",
    "paciente.siguiente": "Next: exams",
    "paciente.dificultad1": "Basic difficulty",
    "paciente.dificultad2": "Medium difficulty",
    "paciente.dificultad3": "High difficulty",
    "paciente.antecedentes": "Medical history",
    "paciente.motivo": "Reason for the visit",
    "paciente.signos": "Signs and symptoms",

    // Result
    "resultado.titulo": "RenalLife · Result",
    "resultado.h1": "Your result",
    "resultado.h1Preguntas": "Answer to get your result",
    "resultado.ver": "See my result",
    "resultado.marcadorAria": "Score",
    "resultado.puntajeAria": "Score: {n} out of 100",
    "resultado.de100": "out of 100",
    "resultado.aprobado": "Case passed!",
    "resultado.reprobado": "Case failed",
    "resultado.revisa": "Review the explanation for each question.",
    "resultado.correctasDe": "{c} of {n} correct",
    "resultado.explicacion": "Explanation",
    "resultado.prevencion": "Prevention",
    "resultado.sinExplicacion": "No explanation for this case.",
    "resultado.sinPrevencion": "No recommendations for this case.",
    "resultado.detalleAria": "Detail by question",
    "resultado.revisaTitulo": "Review your answers",
    "resultado.correcta": "Correct",
    "resultado.incorrecta": "Incorrect",
    "resultado.tuRespuesta": "Your answer: ",
    "resultado.laCorrecta": "The correct one: ",
    "resultado.reiniciar": "Restart case",
    "resultado.siguiente": "Next case",
    "resultado.sinPreguntas": "This case has no questions yet.",
    "resultado.errorEvaluar": "The result could not be calculated. Please try again.",
    "resultado.errorSiguiente": "The next case could not be loaded.",
  },
};

let idioma = "es";

function leerIdiomaGuardado() {
  try {
    const guardado = localStorage.getItem("idioma");
    if (guardado && TEXTOS[guardado]) return guardado;
  } catch (e) {
    /* sin localStorage: se queda en español */
  }
  return "es";
}

// Devuelve el texto de una clave en el idioma actual. {nombre} se reemplaza con valores.nombre
function t(clave, valores) {
  let texto = (TEXTOS[idioma] && TEXTOS[idioma][clave]) || TEXTOS.es[clave] || clave;
  if (valores) {
    Object.keys(valores).forEach((k) => {
      texto = texto.split("{" + k + "}").join(valores[k]);
    });
  }
  return texto;
}

// Pone un texto traducido en un elemento y lo deja marcado para que cambie con el idioma
function setTexto(elemento, clave) {
  elemento.dataset.i18n = clave;
  elemento.textContent = t(clave);
}

function traducirPagina() {
  document.documentElement.lang = idioma;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    el.setAttribute("aria-label", t(el.dataset.i18nAria));
  });
  document.querySelectorAll(".idioma-btn").forEach((b) => {
    b.setAttribute("aria-pressed", String(b.dataset.idioma === idioma));
  });
  const grupo = document.querySelector(".selector-idioma");
  if (grupo) grupo.setAttribute("aria-label", t("idioma.aria"));
}

function cambiarIdioma(nuevo) {
  if (!TEXTOS[nuevo] || nuevo === idioma) return;
  idioma = nuevo;
  try {
    localStorage.setItem("idioma", nuevo);
  } catch (e) {
    /* no se pudo recordar la elección */
  }
  traducirPagina();
  // Las páginas con texto generado por JavaScript escuchan este evento y se vuelven a dibujar
  window.dispatchEvent(new CustomEvent("idioma-cambiado", { detail: nuevo }));
}

// Botones ES | EN al final de la barra de navegación
function crearSelectorIdioma() {
  const barra = document.querySelector(".navbar-end");
  if (!barra || barra.querySelector(".selector-idioma")) return;

  const grupo = document.createElement("div");
  grupo.className = "navbar-item selector-idioma";
  grupo.setAttribute("role", "group");

  [["es", "ES"], ["en", "EN"]].forEach(([codigo, texto]) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "idioma-btn";
    boton.dataset.idioma = codigo;
    boton.textContent = texto;
    boton.addEventListener("click", () => cambiarIdioma(codigo));
    grupo.appendChild(boton);
  });

  barra.appendChild(grupo);
}

idioma = leerIdiomaGuardado();
crearSelectorIdioma();
traducirPagina();
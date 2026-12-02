(function () {
  const guardar = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const leer = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };

  const EN = {
    "Inicio": "Home", "Paciente": "Patient", "Exámenes": "Exams", "Resultado": "Results",
    "Simulador de casos clínicos": "Clinical case simulator",
    "Diagnostica la nefropatía hipertensiva paso a paso": "Diagnose hypertensive nephropathy step by step",
    "Atiende a un paciente simulado, elige los exámenes que pedirías y recibe un puntaje con la explicación del caso y cómo prevenirlo.": "Care for a simulated patient, choose the tests you would order and get a score with the case explanation and how to prevent it.",
    "Empezar": "Start", "Saber más": "Learn more",
    "Paso 1": "Step 1", "Paso 2": "Step 2", "Paso 3": "Step 3",
    "Conoce al paciente": "Meet the patient",
    "Lee la historia clínica: motivo de consulta, antecedentes, signos y síntomas.": "Read the medical history: chief complaint, background, signs and symptoms.",
    "Elige los exámenes": "Choose the tests",
    "Selecciona los estudios que solicitarías para llegar al diagnóstico.": "Select the studies you would order to reach the diagnosis.",
    "Selecciona los estudios que solicitarías para este paciente.": "Select the studies you would order for this patient.",
    "Recibe tu resultado": "Get your result",
    "Responde las preguntas del caso y revisa tu puntaje, la explicación y la prevención.": "Answer the case questions and review your score, the explanation and prevention.",
    "Explora el riñón": "Explore the kidney",
    "Toca una zona (corteza, médula, pelvis, arteria o uréter) para ver qué papel tiene en la nefropatía hipertensiva.": "Tap an area (cortex, medulla, pelvis, artery or ureter) to see its role in hypertensive nephropathy.",
    "Corteza renal": "Renal cortex", "Médula renal": "Renal medulla", "Pelvis renal": "Renal pelvis", "Arteria renal": "Renal artery", "Uréter": "Ureter",
    "Capa externa donde están los glomérulos. En la nefropatía hipertensiva la presión elevada daña glomérulos y arteriolas y produce esclerosis y fibrosis.": "Outer layer containing the glomeruli. In hypertensive nephropathy high pressure damages glomeruli and arterioles, causing sclerosis and fibrosis.",
    "Pirámides renales con los túbulos que concentran la orina. Su daño isquémico reduce la capacidad de concentración y favorece la nicturia.": "Renal pyramids with the tubules that concentrate urine. Ischemic damage reduces concentrating ability and promotes nocturia.",
    "Cavidad que recoge la orina de los cálices y la conduce al uréter. En la ecografía no debe haber hidronefrosis, quistes ni asimetría entre ambos riñones.": "Cavity that collects urine from the calyces and drains it to the ureter. On ultrasound there should be no hydronephrosis, cysts or asymmetry between kidneys.",
    "Lleva la sangre al riñón. Una estenosis de la arteria renal causa hipertensión secundaria, asimetría renal y a veces un soplo abdominal.": "Carries blood to the kidney. Renal artery stenosis causes secondary hypertension, renal asymmetry and sometimes an abdominal bruit.",
    "Conduce la orina del riñón a la vejiga. Su obstrucción causa hidronefrosis, un hallazgo que no corresponde a la nefropatía hipertensiva.": "Carries urine from the kidney to the bladder. Obstruction causes hydronephrosis, a finding not typical of hypertensive nephropathy.",
    "Cargando el caso…": "Loading the case…", "Siguiente: exámenes": "Next: exams", "Siguiente: responder": "Next: answer",
    "Antecedentes": "Medical history", "Motivo de consulta": "Chief complaint", "Signos y síntomas": "Signs and symptoms",
    "Paciente simulado": "Simulated patient", "● Signos vitales": "● Vital signs",
    "Dificultad básica": "Basic difficulty", "Dificultad baja": "Low difficulty", "Dificultad media": "Medium difficulty", "Dificultad alta": "High difficulty",
    "Solicitar estudios": "Request tests", "Resultado ": "Result", "Reintentar": "Retry",
    "Todavía no hay casos cargados en el servidor.": "There are no cases loaded on the server yet.",
    "Este caso no tiene exámenes disponibles. Puedes continuar con las preguntas.": "This case has no tests available. You can continue to the questions.",
    "Este caso todavía no tiene preguntas.": "This case has no questions yet.",
    "Tu resultado": "Your result", "Responde y recibe tu resultado": "Answer and get your result", "Ver mi resultado": "See my result",
    "de 100": "out of 100", "Explicación": "Explanation", "Prevención": "Prevention", "Revisa tus respuestas": "Review your answers",
    "Reiniciar caso": "Restart case", "Siguiente caso": "Next case",
    "¡Caso aprobado!": "Case passed!", "Caso reprobado": "Case failed", "Correcta": "Correct", "Incorrecta": "Incorrect",
    "Sin explicación para este caso.": "No explanation for this case.", "Sin recomendaciones para este caso.": "No recommendations for this case.",
    "Sin responder": "Unanswered",
    "No se pudo calcular el resultado. Inténtalo de nuevo.": "The result could not be calculated. Please try again.",
    "No se pudo cargar el siguiente caso.": "The next case could not be loaded."
  };
  Object.assign(EN, window.CASOS_EN || {});
  const PREFIJOS = [["Tu respuesta: ", "Your answer: "], ["Respuesta correcta: ", "Correct answer: "], ["Por qué no es correcta: ", "Why it is not correct: "]];
  const norm = (t) => t.replace(/\s+/g, " ").trim();
  const originales = new WeakMap();
  let lang = leer("lang") === "en" ? "en" : "es";

  function buscar(t) {
    if (EN[t] !== undefined) return EN[t];
    let m;
    if ((m = t.match(/^(\d+) estudios? seleccionados?$/))) return m[1] + (m[1] === "1" ? " test selected" : " tests selected");
    if ((m = t.match(/^(.*) \((\d+) de (\d+) correctas\)$/))) return (buscar(m[1]) || m[1]) + " (" + m[2] + " of " + m[3] + " correct)";
    for (const [es, en] of PREFIJOS) if (t.startsWith(es)) { const r = t.slice(es.length); return en + (buscar(r) || r); }
    if ((m = t.match(/^([A-F]|\d+)\. (.+)$/))) { const r = buscar(m[2]); if (r !== null) return m[1] + ". " + r; }
    return null;
  }

  function traducirTexto(nodo) {
    const original = originales.has(nodo) ? originales.get(nodo) : nodo.nodeValue;
    const t = norm(original);
    if (!t) return;
    const nuevo = buscar(t);
    if (nuevo === null) return;
    if (!originales.has(nodo)) originales.set(nodo, nodo.nodeValue);
    // Conserva los espacios y saltos de línea del inicio y del final del nodo
    const ini = original.match(/^\s*/)[0], fin = original.match(/\s*$/)[0];
    nodo.nodeValue = ini + nuevo + fin;
  }

  function recorrer(raiz, accion) {
    const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
    const nodos = []; let n;
    while ((n = w.nextNode())) nodos.push(n);
    nodos.forEach(accion);
  }

  function traducirAtributos(aEn) {
    document.querySelectorAll("[data-en]").forEach((el) => {
      if (aEn) { if (el.dataset.es === undefined) el.dataset.es = el.textContent; el.textContent = el.dataset.en; }
      else if (el.dataset.es !== undefined) el.textContent = el.dataset.es;
    });
  }

  const OPC = { childList: true, subtree: true, characterData: true };
  // El observador se pausa mientras traducimos para no reaccionar a nuestros propios cambios
  const obs = new MutationObserver((cambios) => {
    obs.disconnect();
    if (lang === "en") cambios.forEach((c) => {
      if (c.type === "characterData") { originales.delete(c.target); traducirTexto(c.target); }
      c.addedNodes.forEach((n) => (n.nodeType === 3 ? traducirTexto(n) : recorrer(n, traducirTexto)));
    });
    obs.observe(document.body, OPC);
  });

  function aplicarIdioma() {
    obs.disconnect();
    document.documentElement.lang = lang;
    traducirAtributos(lang === "en");
    if (lang === "en") recorrer(document.body, traducirTexto);
    else recorrer(document.body, (n) => { if (originales.has(n)) { n.nodeValue = originales.get(n); originales.delete(n); } });
    document.title = lang === "en"
      ? document.title.replace("VidaRenal", "RenalLife").replace("Exámenes", "Exams").replace("Resultado", "Results").replace("Paciente", "Patient").replace("Inicio", "Home")
      : document.title.replace("RenalLife", "VidaRenal").replace("Exams", "Exámenes").replace("Results", "Resultado").replace("Patient", "Paciente").replace("Home", "Inicio");
    if (btnIdioma) btnIdioma.textContent = lang === "en" ? "ES" : "EN";
    obs.observe(document.body, OPC);
  }

  let tema = leer("tema") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  function aplicarTema() {
    document.documentElement.dataset.theme = tema;
    if (btnTema) {
      btnTema.textContent = tema === "dark" ? "☀" : "☾";
      btnTema.setAttribute("aria-label", tema === "dark" ? "Modo claro / Light mode" : "Modo oscuro / Dark mode");
    }
  }

  const barra = document.querySelector(".navbar-end");
  const crear = (clase) => { const b = document.createElement("button"); b.type = "button"; b.className = "ajuste"; b.id = clase; barra.appendChild(b); return b; };
  const btnIdioma = barra ? crear("btn-idioma") : null;
  const btnTema = barra ? crear("btn-tema") : null;
  if (btnIdioma) btnIdioma.addEventListener("click", () => { lang = lang === "en" ? "es" : "en"; guardar("lang", lang); aplicarIdioma(); });
  if (btnTema) btnTema.addEventListener("click", () => { tema = tema === "dark" ? "light" : "dark"; guardar("tema", tema); aplicarTema(); });

  aplicarTema();
  aplicarIdioma();
})();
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
    "Solicitar estudios": "Request tests", "Reintentar": "Retry",
    "Todavía no hay casos cargados en el servidor.": "There are no cases loaded on the server yet.",
    "Este caso no tiene exámenes disponibles. Puedes continuar con las preguntas.": "This case has no tests available. You can continue to the questions.",
    "Este caso todavía no tiene preguntas.": "This case has no questions yet.",
    "Tu resultado": "Your result", "Responde y recibe tu resultado": "Answer and get your result", "Ver mi resultado": "See my result",
    "de 100": "out of 100", "Explicación": "Explanation", "Prevención": "Prevention", "Revisa tus respuestas": "Review your answers",
    "Reiniciar caso": "Restart case", "Siguiente caso": "Next case",
    "¡Caso aprobado!": "Case passed!", "Caso reprobado": "Case failed", "Correcta": "Correct", "Incorrecta": "Incorrect",
    "Sin explicación para este caso.": "No explanation for this case.", "Sin recomendaciones para este caso.": "No recommendations for this case.",
    "Sin responder": "Unanswered",
    "Resumen": "Summary", "Preguntas": "Questions", "Correctas": "Correct", "Incorrectas": "Incorrect",
    "Para aprobar: 70 de 100": "To pass: 70 out of 100",
    "¡Buen trabajo! Pasa al siguiente caso para seguir practicando.": "Great job! Move on to the next case to keep practicing.",
    "Repasa la explicación y las respuestas incorrectas, y reinicia el caso para mejorar tu puntaje.": "Review the explanation and the incorrect answers, then restart the case to improve your score.",
    "No se pudo calcular el resultado. Inténtalo de nuevo.": "The result could not be calculated. Please try again.",
    "No se pudo cargar el siguiente caso.": "The next case could not be loaded."
  };
  Object.assign(EN, window.CASOS_EN || {});
  const PREFIJOS = [["Tu respuesta: ", "Your answer: "], ["Respuesta correcta: ", "Correct answer: "], ["Por qué no es correcta: ", "Why it is not correct: "]];
  const norm = (t) => t.replace(/\s+/g, " ").trim();
  const originales = new WeakMap();
  let lang = leer("lang") === "en" ? "en" : "es";

  const clave = (t) => t.normalize("NFC").replace(/\s+/g, " ").trim();
  const ENN = {};
  Object.keys(EN).forEach((k) => { const c = clave(k); if (!(c in ENN) || k === c) ENN[c] = EN[k]; });

  function buscar(t) {
    const c = clave(t);
    if (ENN[c] !== undefined) return ENN[c];
    let m;
    if ((m = c.match(/^(\d+) estudios? seleccionados?$/))) return m[1] + (m[1] === "1" ? " test selected" : " tests selected");
    if ((m = c.match(/^(.*) \((\d+) de (\d+) correctas\)$/))) { const r = buscar(m[1]); return r === null ? null : r + " (" + m[2] + " of " + m[3] + " correct)"; }
    for (const [es, en] of PREFIJOS) if (c.startsWith(es)) { const r = buscar(c.slice(es.length)); return r === null ? null : en + r; }
    if ((m = c.match(/^([A-F]|\d+)\. (.+)$/))) { const r = buscar(m[2]); if (r !== null) return m[1] + ". " + r; }
    return null;
  }

  let CACHE = {};
  try { CACHE = JSON.parse(leer("trad_cache") || "{}"); } catch (e) { CACHE = {}; }
  const decodificar = (h) => { const x = document.createElement("textarea"); x.innerHTML = h; return x.value; };
  const pareceEspanol = (t) => t.length >= 12 && (/[áéíóúñ¿¡]/i.test(t) || /\b(el|la|los|las|de|del|que|con|para|por|una|un|es|se|y|en|al|no)\b/i.test(t)) && !/\b(the|and|of|with|is|are)\b/i.test(t);

  async function traducirApi(texto) {
    const frases = texto.split(/(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÑ¿¡])/);
    const trozos = [];
    let actual = "";
    frases.forEach((f) => {
      if (actual && (actual + " " + f).length > 400) { trozos.push(actual); actual = f; }
      else actual = actual ? actual + " " + f : f;
    });
    if (actual) trozos.push(actual);
    const partes = await Promise.all(trozos.map(async (z) => {
      const r = await fetch("https://api.mymemory.translated.net/get?langpair=es|en&q=" + encodeURIComponent(z));
      const d = await r.json();
      const txt = d && d.responseData && d.responseData.translatedText;
      if (!d || Number(d.responseStatus) !== 200 || !txt || /MYMEMORY WARNING/i.test(txt)) throw new Error("sin traducción");
      return decodificar(txt);
    }));
    return partes.join(" ");
  }

  const enCurso = {};
  function traducirRemoto(nodo, original, t) {
    if (originales.has(nodo) || !pareceEspanol(t)) return;
    const ini = original.match(/^\s*/)[0], fin = original.match(/\s*$/)[0];
    const poner = (res, asincrono) => {
      if (lang !== "en" || originales.has(nodo) || nodo.nodeValue !== original) return;
      if (asincrono) obs.disconnect();
      originales.set(nodo, original);
      nodo.nodeValue = ini + res + fin;
      if (asincrono) obs.observe(document.body, OPC);
    };
    if (CACHE[t]) { poner(CACHE[t], false); return; }
    if (!enCurso[t]) {
      enCurso[t] = traducirApi(t).then((res) => {
        CACHE[t] = res;
        guardar("trad_cache", JSON.stringify(CACHE));
        return res;
      }).catch(() => null).finally(() => { delete enCurso[t]; });
    }
    enCurso[t].then((res) => { if (res) poner(res, true); });
  }

  function traducirTexto(nodo) {
    const padre = nodo.parentNode;
    if (padre && /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA)$/.test(padre.nodeName)) return;
    const original = originales.has(nodo) ? originales.get(nodo) : nodo.nodeValue;
    const t = norm(original);
    if (!t) return;
    const nuevo = buscar(t);
    if (nuevo === null) { traducirRemoto(nodo, original, t); return; }
    if (!originales.has(nodo)) originales.set(nodo, nodo.nodeValue);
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
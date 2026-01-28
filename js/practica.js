// Lógica de la zona de práctica y validación de ejercicios
(function () {
  const selectTemas = document.getElementById("tema-select");
  const editor = document.getElementById("editor-html");
  const preview = document.getElementById("preview");
  const feedback = document.getElementById("feedback");
  const estado = document.getElementById("estado-validacion");
  const instrucciones = document.getElementById("indicaciones");

  function getTemaById(id) {
    return (window.catalogoTemas?.niveles || [])
      .flatMap((n) => n.temas)
      .find((t) => t.id === id);
  }

  function poblarSelector() {
    if (!selectTemas) return;
    (window.catalogoTemas?.niveles || []).forEach((nivel) => {
      const optGroup = document.createElement("optgroup");
      optGroup.label = nivel.nombre;
      nivel.temas.forEach((tema) => {
        const opt = document.createElement("option");
        opt.value = tema.id;
        opt.textContent = tema.titulo;
        optGroup.appendChild(opt);
      });
      selectTemas.appendChild(optGroup);
    });
  }

  function cargarTema(temaId) {
    const tema = getTemaById(temaId);
    if (!tema || !editor || !instrucciones) return;
    editor.value = tema.ejemploCodigo;
    instrucciones.innerHTML = "";

    const pObj = document.createElement("p");
    pObj.innerHTML = `<strong>Objetivo:</strong> ${tema.objetivo}`;
    instrucciones.appendChild(pObj);

    const pInst = document.createElement("p");
    pInst.textContent = tema.ejercicio.instrucciones;
    instrucciones.appendChild(pInst);

    const ul = document.createElement("ul");
    tema.ejercicio.requisitos.forEach((r) => {
      const li = document.createElement("li");
      li.textContent = r.texto;
      ul.appendChild(li);
    });
    instrucciones.appendChild(ul);

    limpiarFeedback();
  }

  function limpiarFeedback() {
    if (feedback) feedback.innerHTML = "";
    if (estado) {
      estado.textContent = "Sin validar";
      estado.className = "badge neutro";
    }
  }

  function ejecutarHTML() {
    if (!preview || !editor) return;
    preview.srcdoc = editor.value;
  }

  function validar() {
    const temaId = selectTemas.value;
    const tema = getTemaById(temaId);
    if (!tema || !editor) return;
    const codigo = editor.value;
    const resultados = tema.ejercicio.requisitos.map((req) => {
      const cumple = comprobarRegla(codigo, req);
      return { ...req, cumple };
    });
    const todoBien = resultados.every((r) => r.cumple);
    mostrarFeedback(resultados, tema, todoBien);
  }

  function comprobarRegla(html, req) {
    const lower = html.toLowerCase();
    if (req.tipo === "incluye") {
      return lower.includes(req.valor.toLowerCase());
    }
    if (req.tipo === "tag") {
      const regex = new RegExp(`<${req.valor}\\b`, "i");
      return regex.test(html);
    }
    if (req.tipo === "atributo") {
      const tagRegex = new RegExp(`<${req.tag}\\b`, "i");
      if (req.opcionalSiNoHayTag && !tagRegex.test(html)) {
        return true;
      }
      const regex = new RegExp(`<${req.tag}[^>]*\\b${req.attr}(\\s*=|\\b)`, "i");
      return regex.test(html);
    }
    return false;
  }

  function mostrarFeedback(resultados, tema, exito) {
    if (estado) {
      estado.textContent = exito ? "Correcto" : "Aún no";
      estado.className = `badge ${exito ? "exito" : "error"}`;
    }
    if (!feedback) return;
    feedback.innerHTML = "";
    const p = document.createElement("p");
    p.textContent = exito ? tema.retroalimentacion.correcto : tema.retroalimentacion.incorrecto;
    feedback.appendChild(p);
    const ul = document.createElement("ul");
    ul.className = "lista-validacion";
    resultados.forEach((r) => {
      const li = document.createElement("li");
      li.className = r.cumple ? "ok" : "fail";
      li.textContent = `${r.cumple ? "✅" : "❌"} ${r.texto}`;
      ul.appendChild(li);
    });
    feedback.appendChild(ul);
  }

  function restaurarEjemplo() {
    const tema = getTemaById(selectTemas.value);
    if (tema) {
      editor.value = tema.ejemploCodigo;
      limpiarFeedback();
    }
  }

  function limpiarEditor() {
    if (editor) editor.value = "";
    limpiarFeedback();
  }

  function leerQueryTema() {
    const params = new URLSearchParams(window.location.search);
    return params.get("tema");
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (!selectTemas) return;
    poblarSelector();
    const temaInicial = leerQueryTema() || selectTemas.value;
    selectTemas.value = temaInicial;
    cargarTema(temaInicial);
    ejecutarHTML();

    selectTemas.addEventListener("change", (e) => cargarTema(e.target.value));
    document.getElementById("btn-ejecutar")?.addEventListener("click", ejecutarHTML);
    document.getElementById("btn-validar")?.addEventListener("click", validar);
    document.getElementById("btn-restaurar")?.addEventListener("click", restaurarEjemplo);
    document.getElementById("btn-limpiar")?.addEventListener("click", limpiarEditor);
  });
})();

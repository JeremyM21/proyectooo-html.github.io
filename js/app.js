// Funciones generales para navegacion, progreso y renderizado de niveles
(function () {
  // Aplicar tema guardado al iniciar
  try {
    const settings = window.storageAPI?.getSettings ? window.storageAPI.getSettings() : { theme: "light" };
    window.storageAPI?.applyTheme(settings.theme || "light");
  } catch (e) {
    // si falla, usar tema por defecto
    document.documentElement.setAttribute("data-theme", "light");
  }

  const escapeHTML = (str = "") =>
    str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

  const getNivelData = (nivelId) =>
    (window.catalogoTemas?.niveles || []).find((n) => n.id === nivelId);

  function calcularProgresoNivel(nivelId) {
    const nivel = getNivelData(nivelId);
    if (!nivel) return { porcentaje: 0, total: 0, completos: 0 };
    const completados = window.storageAPI.getProgress().completed;
    const completos = nivel.temas.filter((t) => completados.includes(t.id)).length;
    const total = nivel.temas.length;
    const porcentaje = total === 0 ? 0 : Math.round((completos / total) * 100);
    return { porcentaje, total, completos };
  }

  function actualizarBarrasProgreso() {
    const barras = document.querySelectorAll("[data-progress-level]");
    barras.forEach((barra) => {
      const nivelId = barra.getAttribute("data-progress-level");
      const datos = calcularProgresoNivel(nivelId);
      const fill = barra.querySelector(".progress-fill");
      const label = barra.querySelector(".progress-label");
      if (fill) fill.style.width = `${datos.porcentaje}%`;
      if (label) {
        label.textContent = `${datos.porcentaje}% completado (${datos.completos}/${datos.total})`;
      }
    });
  }

  function crearTarjetaTema(tema, nivelId) {
    const card = document.createElement("article");
    card.className = "card tema-card";
    card.setAttribute("data-tema-id", tema.id);

    const completado = window.storageAPI.isCompleted(tema.id);

    card.innerHTML = `
      <header class="card-header">
        <div>
          <p class="chip">${nivelId.toUpperCase()}</p>
          <h3>${tema.titulo}</h3>
          <p class="objetivo">${tema.objetivo}</p>
        </div>
        <span class="estado ${completado ? "completado" : ""}">
          ${completado ? "Completado" : "Pendiente"}
        </span>
      </header>
      <details ${completado ? "open" : ""}>
        <summary>Ver teoria y ejemplo</summary>
        <div class="teoria">
          ${tema.teoriaBreve.map((p) => `<p>${escapeHTML(p)}</p>`).join("")}
          <pre><code>${escapeHTML(tema.ejemploCodigo)}</code></pre>
          <p class="ejercicio"><strong>Ejercicio:</strong> ${tema.ejercicio.instrucciones}</p>
          <div class="acciones-tema">
            <a class="btn secundario" href="practica.html?tema=${tema.id}">Practicar este tema</a>
            <button class="btn primario btn-completar" data-accion="completar" data-tema="${tema.id}">Marcar como completado</button>
          </div>
        </div>
      </details>
    `;

    return card;
  }

  function renderNivel(nivelId) {
    const contenedor = document.getElementById("temas-listado");
    const contador = document.getElementById("contador-progreso");
    const nivel = getNivelData(nivelId);
    if (!contenedor || !nivel) return;
    contenedor.innerHTML = "";
    nivel.temas.forEach((tema) => {
      contenedor.appendChild(crearTarjetaTema(tema, nivelId));
    });
    actualizarIndicadorNivel(nivelId, contador);
    contenedor.addEventListener("click", manejarMarcarCompleto);
  }

  function actualizarIndicadorNivel(nivelId, elementoTexto) {
    const datos = calcularProgresoNivel(nivelId);
    const barra = document.querySelector(`[data-progress-level="${nivelId}"] .progress-fill`);
    if (barra) barra.style.width = `${datos.porcentaje}%`;
    if (elementoTexto) {
      elementoTexto.textContent = `Completados: ${datos.completos} de ${datos.total}`;
    }
    document.querySelectorAll(`[data-tema-id][data-tema-id^="${nivelId}_"] .estado`).forEach((estadoEl) => {
      const temaId = estadoEl.closest("[data-tema-id]")?.dataset.temaId;
      const done = temaId ? window.storageAPI.isCompleted(temaId) : false;
      estadoEl.textContent = done ? "Completado" : "Pendiente";
      estadoEl.classList.toggle("completado", done);
    });
  }

  function manejarMarcarCompleto(event) {
    const target = event.target;
    if (target.matches("[data-accion='completar']")) {
      const temaId = target.getAttribute("data-tema");
      window.storageAPI.markCompleted(temaId);
      target.textContent = "Marcado";
      const nivelId = temaId.split("_")[0];
      actualizarIndicadorNivel(nivelId, document.getElementById("contador-progreso"));
      actualizarBarrasProgreso();
    }
  }

  function inicializarNivelSiExiste() {
    const main = document.querySelector("main[data-nivel]");
    if (main) {
      const nivelId = main.getAttribute("data-nivel");
      renderNivel(nivelId);
    }
  }

  function inicializarBotonTop() {
    const btnTop = document.getElementById("btn-top");
    if (!btnTop) return;
    window.addEventListener("scroll", () => {
      btnTop.classList.toggle("visible", window.scrollY > 250);
    });
    btnTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    actualizarBarrasProgreso();
    inicializarNivelSiExiste();
    inicializarBotonTop();
  });
})();

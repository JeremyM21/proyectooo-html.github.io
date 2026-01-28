// Quiz render con textContent y guardado en localStorage
(function () {
  const selectNivel = document.getElementById("nivel-quiz");
  const contenedor = document.getElementById("quizContainer");
  const btnGrade = document.getElementById("btnGrade");
  const resultado = document.getElementById("quizResult");
  const btnReintentar = document.getElementById("btn-reintentar");
  const ultimoPuntaje = document.getElementById("ultimo-puntaje");

  const nombresNivel = {
    basico: "Básico",
    intermedio: "Intermedio",
    avanzado: "Avanzado"
  };

  function getQuestions(level) {
    return (window.QUIZ_QUESTIONS && window.QUIZ_QUESTIONS[level]) || [];
  }

  function poblarNiveles() {
    if (!selectNivel) return;
    Object.keys(window.QUIZ_QUESTIONS || {}).forEach((nivel) => {
      const opt = document.createElement("option");
      opt.value = nivel;
      opt.textContent = nombresNivel[nivel] || nivel;
      selectNivel.appendChild(opt);
    });
  }

  function renderQuiz(level) {
    if (!contenedor) return;
    const questions = getQuestions(level);
    contenedor.innerHTML = "";
    questions.forEach((q, index) => {
      const card = document.createElement("article");
      card.className = "quiz-card";

      const fieldset = document.createElement("fieldset");
      const legend = document.createElement("legend");
      legend.textContent = `${index + 1}. ${q.question}`;
      fieldset.appendChild(legend);

      const optionsDiv = document.createElement("div");
      optionsDiv.className = "options";

      q.options.forEach((opcion, i) => {
        const label = document.createElement("label");
        label.className = "option";

        const input = document.createElement("input");
        input.type = "radio";
        input.name = `q_${q.id}`;
        input.value = String(i);
        input.id = `${q.id}_opt_${i}`;

        const span = document.createElement("span");
        span.className = "option-text";
        if (opcion.trim().startsWith("<") && opcion.trim().endsWith(">")) {
          span.classList.add("is-code");
        }
        span.textContent = opcion;

        label.setAttribute("for", input.id);
        label.appendChild(input);
        label.appendChild(span);
        optionsDiv.appendChild(label);
      });

      const feedback = document.createElement("div");
      feedback.className = "feedback-item";
      feedback.setAttribute("data-feedback", q.id);

      fieldset.appendChild(optionsDiv);
      fieldset.appendChild(feedback);
      card.appendChild(fieldset);
      contenedor.appendChild(card);
    });
    resultado.textContent = "";
    resultado.className = "alerta";
  }

  function marcarSeleccion(event) {
    if (!event.target.matches("input[type='radio']")) return;
    const { name } = event.target;
    document.querySelectorAll(`input[name='${name}']`).forEach((inp) => {
      inp.closest(".option")?.classList.toggle("selected", inp.checked);
    });
  }

  function calificar() {
    const level = selectNivel.value;
    const questions = getQuestions(level);
    let aciertos = 0;
    questions.forEach((q) => {
      const seleccionado = document.querySelector(`input[name="q_${q.id}"]:checked`);
      const feedbackEl = document.querySelector(`[data-feedback="${q.id}"]`);
      if (seleccionado && Number(seleccionado.value) === q.correctIndex) {
        aciertos++;
        if (feedbackEl) feedbackEl.textContent = `✅ Correcta. ${q.explanation}`;
      } else {
        const seleccionTxt =
          seleccionado && q.options[Number(seleccionado.value)] ? q.options[Number(seleccionado.value)] : "Sin responder";
        if (feedbackEl)
          feedbackEl.textContent = `❌ Incorrecta (${seleccionTxt}). Correcta: ${q.options[q.correctIndex]}. ${q.explanation}`;
      }
    });
    const total = questions.length;
    resultado.textContent = `Puntaje: ${aciertos}/${total}`;
    resultado.className = "alerta " + (aciertos === total ? "exito" : "info");
    window.storageAPI.saveQuizScore(level, aciertos, total);
    mostrarUltimoPuntaje();
  }

  function limpiarSeleccion() {
    contenedor.querySelectorAll("input[type='radio']").forEach((inp) => {
      inp.checked = false;
      inp.closest(".option")?.classList.remove("selected");
    });
    contenedor.querySelectorAll("[data-feedback]").forEach((fb) => (fb.textContent = ""));
    resultado.textContent = "";
    resultado.className = "alerta";
  }

  function mostrarUltimoPuntaje() {
    if (!ultimoPuntaje) return;
    const level = selectNivel.value;
    const scores = window.storageAPI.getQuizScores();
    const registro = scores[level];
    if (registro) {
      ultimoPuntaje.textContent = `Último puntaje: ${registro.score}/${registro.total} (${registro.date})`;
    } else {
      ultimoPuntaje.textContent = "Último puntaje: -";
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (!selectNivel || !contenedor) return;
    poblarNiveles();
    renderQuiz(selectNivel.value);
    mostrarUltimoPuntaje();
    contenedor.addEventListener("change", marcarSeleccion);
    selectNivel.addEventListener("change", () => {
      renderQuiz(selectNivel.value);
      mostrarUltimoPuntaje();
    });
    btnGrade?.addEventListener("click", calificar);
    btnReintentar?.addEventListener("click", limpiarSeleccion);
  });
})();

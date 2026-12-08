/**
 * ============================================================================
 * ARCHIVO: js/app.js
 * DESCRIPCION: Controlador principal de la interfaz de usuario.
 *              Maneja la navegacion entre vistas, el renderizado dinamico y
 *              los eventos de botones y formularios.
 * ============================================================================
 */

const App = (() => {
  // Guarda la pantalla activa, la unidad o nivel elegido y el feedback actual
  let currentView = "home";
  let selectedUnitId = null;
  let selectedLevelId = null;
  let currentFeedback = null;

  // Convierte el estado interno en texto legible
  function formatStatusLabel(status) {
    const labels = {
      pendiente: "Pendiente",
      en_progreso: "En Progreso",
      completado: "Completado"
    };
    return labels[status] || "Pendiente";
  }

  // Resalta el enlace activo en la barra superior
  function updateNavbarActive(viewName) {
    const buttons = document.querySelectorAll(".nav-link");
    buttons.forEach((btn) => {
      const target = btn.getAttribute("data-view");
      if (
        target === viewName ||
        (viewName === "unit" && target === "units") ||
        (viewName === "level" && target === "units")
      ) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    });
  }

  // Cambia de vista y desplaza hacia arriba
  function navigate(viewName, unitId = null, levelId = null) {
    currentView = viewName;
    if (unitId !== null) selectedUnitId = unitId;
    if (levelId !== null) selectedLevelId = levelId;
    currentFeedback = null;

    updateNavbarActive(viewName);
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Pinta la vista correspondiente
  function render() {
    const container = document.getElementById("app-container");
    if (!container) return;

    switch (currentView) {
      case "home":
        container.innerHTML = renderHomeView();
        break;
      case "units":
        container.innerHTML = renderUnitsOnlyView();
        break;
      case "unit":
        container.innerHTML = renderSingleUnitView(selectedUnitId);
        break;
      case "level":
        container.innerHTML = renderLevelView(selectedLevelId);
        break;
      case "progress":
        container.innerHTML = renderProgressView();
        break;
      case "about":
        container.innerHTML = renderAboutView();
        break;
      default:
        container.innerHTML = renderHomeView();
    }
  }

  // Genera las tarjetas de unidades para inicio y el apartado de unidades
  function buildUnitCardsHtml() {
    return CURRICULUM_DATA.units
      .map((unit) => {
        const unitPercent = ProgressManager.getUnitPercent(unit.id);
        const topicsHtml = unit.levels
          .map((lvl) => {
            const lvlProg = ProgressManager.getLevelProgress(lvl.id);
            const icon =
              lvlProg.status === "completado"
                ? "✅"
                : lvlProg.status === "en_progreso"
                ? "⏳"
                : "📘";
            return `<li><span>${icon}</span> <span>${lvl.title}</span></li>`;
          })
          .join("");

        return `
          <article class="unit-card">
            <div>
              <span class="unit-badge">Unidad ${unit.id}</span>
              <h2>${unit.title}</h2>
              <p class="unit-desc">${unit.description}</p>
              <ul class="topic-list">
                ${topicsHtml}
              </ul>
            </div>

            <div>
              <div class="progress-header">
                <span>Progreso de unidad</span>
                <span>${unitPercent}%</span>
              </div>
              <div class="progress-track light" style="margin-bottom: 1.25rem;">
                <div class="progress-fill primary" style="width: ${unitPercent}%;"></div>
              </div>
              <button class="btn btn-primary" style="width: 100%;" onclick="App.navigate('unit', ${unit.id})">
                Entrar a la Unidad →
              </button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // Vista principal del curso
  function renderHomeView() {
    const stats = ProgressManager.getGlobalStats();

    return `
      <section class="hero-banner">
        <h1>Circuitos Electricos en Corriente Directa</h1>
        <p>
          Plataforma educativa interactiva disenada para dominar paso a paso los fundamentos de CD,
          leyes electricas y analisis de redes mediante teoria clara, ejemplos guiados y practica evaluable.
        </p>

        <div class="progress-card">
          <div class="progress-header">
            <span>Progreso General del Curso</span>
            <span>${stats.percent}% completado</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width: ${stats.percent}%;"></div>
          </div>
          <div class="progress-meta">
            <span>Niveles completados: <strong>${stats.completedLevels} de ${stats.totalLevels}</strong></span>
            <span>Estado global: <strong>${stats.globalStatusText}</strong></span>
          </div>
        </div>
      </section>

      <div class="section-title">
        <h2>Unidades de Aprendizaje</h2>
        <button class="btn btn-outline" onclick="App.navigate('progress')">
          Ver detalle de progreso
        </button>
      </div>

      <section class="cards-grid">
        ${buildUnitCardsHtml()}
      </section>
    `;
  }

  // Vista con todas las unidades
  function renderUnitsOnlyView() {
    return `
      <div class="section-title">
        <h1>Todas las Unidades del Programa</h1>
      </div>
      <section class="cards-grid">
        ${buildUnitCardsHtml()}
      </section>
    `;
  }

  // Vista de una unidad y sus niveles
  function renderSingleUnitView(unitId) {
    const unit = CURRICULUM_DATA.units.find((u) => u.id === unitId);
    if (!unit) return renderHomeView();

    const unitPercent = ProgressManager.getUnitPercent(unit.id);

    const levelsHtml = unit.levels
      .map((level) => {
        const prog = ProgressManager.getLevelProgress(level.id);
        const internalPercent = ProgressManager.getLevelInternalPercent(level.id);
        const btnText =
          prog.status === "completado"
            ? "Repasar Nivel"
            : prog.status === "en_progreso"
            ? "Continuar Nivel"
            : "Iniciar Nivel";

        const resumeNote =
          prog.status === "en_progreso"
            ? `<p style="font-size: 0.85rem; color: #52717A; margin-top: 0.5rem;">
                 Ultimo ejercicio activo: <strong>${prog.currentExerciseIndex + 1} de ${level.exercises.length}</strong>
               </p>`
            : "";

        return `
          <article class="level-card">
            <div>
              <div style="display: flex; justify-content: space-between; align-items: center; gap: 0.5rem; margin-bottom: 0.85rem;">
                <span class="unit-badge" style="margin-bottom: 0;">Nivel ${level.id}</span>
                <span class="status-badge status-${prog.status}">
                  ${formatStatusLabel(prog.status)}
                </span>
              </div>
              <h3>${level.title}</h3>
              <p class="unit-desc">${level.shortDesc}</p>
              ${resumeNote}
            </div>

            <div style="margin-top: 1.25rem;">
              <div class="progress-header">
                <span>Avance del nivel</span>
                <span>${internalPercent}%</span>
              </div>
              <div class="progress-track light" style="margin-bottom: 1.15rem;">
                <div class="progress-fill primary" style="width: ${internalPercent}%;"></div>
              </div>
              <button class="btn btn-primary" style="width: 100%;" onclick="App.navigate('level', ${unit.id}, ${level.id})">
                ${btnText} →
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    return `
      <div class="breadcrumb">
        <button class="btn btn-outline" onclick="App.navigate('home')">← Volver a Inicio</button>
      </div>

      <section class="hero-banner">
        <span class="unit-badge" style="background-color: var(--color-secondary);">Unidad ${unit.id}</span>
        <h1>${unit.title}</h1>
        <p>${unit.description}</p>
        <div class="progress-card">
          <div class="progress-header">
            <span>Progreso de la Unidad ${unit.id}</span>
            <span>${unitPercent}%</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width: ${unitPercent}%;"></div>
          </div>
        </div>
      </section>

      <div class="section-title">
        <h2>Niveles Disponibles</h2>
      </div>

      <section class="cards-grid">
        ${levelsHtml}
      </section>
    `;
  }

  // Vista completa del nivel: teoria, formulas, ejemplo y ejercicios
  function renderLevelView(levelId) {
    let targetUnit = null;
    let targetLevel = null;

    CURRICULUM_DATA.units.forEach((u) => {
      u.levels.forEach((l) => {
        if (l.id === levelId) {
          targetUnit = u;
          targetLevel = l;
        }
      });
    });

    if (!targetLevel) return renderHomeView();

    const prog = ProgressManager.getLevelProgress(levelId);
    const internalPercent = ProgressManager.getLevelInternalPercent(levelId);

    const paragraphsHtml = targetLevel.theory.paragraphs
      .map((p) => `<p style="margin-bottom: 0.75rem;">${p}</p>`)
      .join("");

    const diagramHtml = targetLevel.theory.diagramSvg
      ? `<div class="diagram-container">${targetLevel.theory.diagramSvg}</div>`
      : "";

    const formulasHtml = targetLevel.formulas
      .map(
        (f) => `
        <div class="formula-box">
          <div style="font-size: 0.85rem; color: var(--color-accent-soft);">${f.name}</div>
          <div class="formula-math">${f.expression}</div>
          <div class="formula-desc">${f.description}</div>
        </div>
      `
      )
      .join("");

    // Soporta ejemplo en dos columnas (con imagen por columna) o ejemplo sencillo con imagen/HTML
    let exampleBodyHtml = "";
    if (Array.isArray(targetLevel.example.columns) && targetLevel.example.columns.length > 0) {
      const colsHtml = targetLevel.example.columns
        .map((col) => {
          const colImgHtml = col.image
            ? `
              <div class="example-col-img">
                <img
                  src="${col.image}"
                  alt="${col.imageAlt || col.title || "Circuito del ejemplo"}"
                />
              </div>
            `
            : "";

          const colStepsHtml = (col.steps || []).map((s) => `<li>${s}</li>`).join("");

          return `
            <div class="example-col-card">
              <h3>${col.title}</h3>
              ${colImgHtml}
              <div class="example-col-steps">
                <strong>Procedimiento:</strong>
                <ol>
                  ${colStepsHtml}
                </ol>
              </div>
            </div>
          `;
        })
        .join("");

      exampleBodyHtml = `<div class="example-columns-grid">${colsHtml}</div>`;
    } else {
      const exampleImageHtml = targetLevel.example.image
        ? `<div class="diagram-container">${targetLevel.example.image}</div>`
        : "";
      const stepsHtml = (targetLevel.example.steps || []).map((s) => `<li>${s}</li>`).join("");
      exampleBodyHtml = `
        ${exampleImageHtml}
        <div class="example-steps">
          <strong>Procedimiento de solucion:</strong>
          <ol>
            ${stepsHtml}
          </ol>
        </div>
      `;
    }

    const exercisesSectionHtml = prog.exercisesFinished
      ? renderLevelResultsBox(targetLevel, prog)
      : renderActiveExerciseBox(targetLevel, prog);

    return `
      <div class="breadcrumb">
        <button class="btn btn-outline" onclick="App.navigate('unit', ${targetUnit.id})">
          ← Volver a ${targetUnit.title}
        </button>
      </div>

      <section class="level-header-box">
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.75rem; margin-bottom: 0.5rem;">
          <span class="unit-badge" style="background-color: var(--color-secondary); margin: 0;">
            ${targetUnit.title}
          </span>
          <span class="status-badge status-${prog.status}">
            ${formatStatusLabel(prog.status)}
          </span>
        </div>
        <h1 style="margin-bottom: 1rem;">${targetLevel.title}</h1>

        <div class="progress-card">
          <div class="progress-header">
            <span>Progreso interno del nivel</span>
            <span>${internalPercent}% completado</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width: ${internalPercent}%;"></div>
          </div>
          <div class="checklist-pills">
            <span class="pill-item">Teoria ${prog.readings.theory ? "✅" : "❌"}</span>
            <span class="pill-item">Formulas ${prog.readings.formulas ? "✅" : "❌"}</span>
            <span class="pill-item">Ejemplo ${prog.readings.example ? "✅" : "❌"}</span>
            <span class="pill-item">Ejercicios ${prog.exercisesFinished ? "✅" : "❌"}</span>
          </div>
        </div>
      </section>

      <section class="content-card level-section">
        <div>
          <span class="section-header-tag">Seccion 1 &bull; Teoria</span>
          <h2 style="color: var(--color-primary-dark); margin-bottom: 0.75rem;">
            ${targetLevel.theory.heading}
          </h2>
          ${paragraphsHtml}
          ${diagramHtml}
        </div>
        <div>
          <button
            class="btn btn-check ${prog.readings.theory ? "checked" : ""}"
            onclick="App.handleToggleReading(${levelId}, 'theory')"
          >
            ${prog.readings.theory ? "✅ Explicacion leida" : "⬜ Marcar explicacion como leida"}
          </button>
        </div>
      </section>

      <section class="content-card level-section">
        <div>
          <span class="section-header-tag">Seccion 2 &bull; Formulas</span>
          <h2 style="color: var(--color-primary-dark); margin-bottom: 0.5rem;">
            Formulas Fundamentales
          </h2>
          <div class="formula-grid">
            ${formulasHtml}
          </div>
        </div>
        <div>
          <button
            class="btn btn-check ${prog.readings.formulas ? "checked" : ""}"
            onclick="App.handleToggleReading(${levelId}, 'formulas')"
          >
            ${prog.readings.formulas ? "✅ Formulas revisadas" : "⬜ Marcar formulas como revisadas"}
          </button>
        </div>
      </section>

      <section class="content-card level-section">
        <div>
          <span class="section-header-tag">Seccion 3 &bull; Ejemplo Guiado</span>
          <h2 style="color: var(--color-primary-dark); margin-bottom: 0.5rem;">
            Ejemplo Resuelto Paso a Paso
          </h2>
          <p><strong>Problema:</strong> ${targetLevel.example.problem}</p>
          ${exampleBodyHtml}
        </div>
        <div>
          <button
            class="btn btn-check ${prog.readings.example ? "checked" : ""}"
            onclick="App.handleToggleReading(${levelId}, 'example')"
          >
            ${prog.readings.example ? "✅ Ejemplo revisado" : "⬜ Marcar ejemplo como revisado"}
          </button>
        </div>
      </section>

      <section class="content-card level-section exercise-box" id="exercises-anchor">
        ${exercisesSectionHtml}
      </section>
    `;
  }

  // Renderiza el ejercicio activo y su diagrama si lo tiene
  function renderActiveExerciseBox(level, prog) {
    const idx = prog.currentExerciseIndex;
    const total = level.exercises.length;
    const exercise = level.exercises[idx];
    const exState = prog.exercises[idx];

    const exerciseImageHtml = exercise.image
      ? `
        <div class="diagram-container exercise-diagram">
          <img
            src="${exercise.image}"
            alt="${exercise.imageAlt || "Diagrama del ejercicio"}"
          />
        </div>
      `
      : "";

    let inputHtml = "";

    if (exercise.type === "multiple") {
      inputHtml = `<div class="options-list">
        ${exercise.options
          .map((opt, optIndex) => {
            const isChecked = exState.userAnswer === optIndex ? "checked" : "";
            const isDisabled = exState.completed ? "disabled" : "";
            return `
              <label class="option-label">
                <input
                  type="radio"
                  name="exercise-option"
                  value="${optIndex}"
                  ${isChecked}
                  ${isDisabled}
                />
                <span>${opt}</span>
              </label>
            `;
          })
          .join("")}
      </div>`;
    } else {
      const savedVal = exState.userAnswer !== null ? exState.userAnswer : "";
      const isDisabled = exState.completed ? "disabled" : "";
      inputHtml = `
        <div class="numeric-input-group">
          <input
            type="text"
            id="numeric-answer-input"
            class="numeric-input"
            inputmode="decimal"
            placeholder="Escribe tu resultado..."
            value="${savedVal}"
            ${isDisabled}
            onkeydown="if(event.key==='Enter') App.handleValidateExercise(${level.id}, ${idx})"
          />
          <span class="unit-tag">${exercise.unit || ""}</span>
        </div>
      `;
    }

    let feedbackHtml = "";
    if (currentFeedback) {
      const boxClass =
        currentFeedback.feedbackType === "correct"
          ? "feedback-correct"
          : currentFeedback.feedbackType === "hint"
          ? "feedback-hint"
          : "feedback-incorrect";

      const procHtml = currentFeedback.showProcedure
        ? `<div class="procedure-box"><strong>Procedimiento completo:</strong> ${currentFeedback.procedureText}</div>`
        : "";

      feedbackHtml = `
        <div class="feedback-box ${boxClass}">
          <strong>${currentFeedback.feedbackTitle}</strong>
          <p style="margin-top: 0.35rem;">${currentFeedback.feedbackDetail}</p>
          ${procHtml}
        </div>
      `;
    } else if (exState.completed) {
      const boxClass = exState.correct ? "feedback-correct" : "feedback-incorrect";
      const title = exState.correct
        ? "✅ Ejercicio respondido correctamente"
        : "❌ Ejercicio finalizado sin acierto";
      feedbackHtml = `
        <div class="feedback-box ${boxClass}">
          <strong>${title}</strong>
          <div class="procedure-box"><strong>Procedimiento completo:</strong> ${exercise.procedure}</div>
        </div>
      `;
    }

    const validateBtnDisabled = exState.completed ? "disabled" : "";
    const nextBtnHtml = exState.completed
      ? `<button class="btn btn-primary" onclick="App.handleNextExercise(${level.id})">
           ${idx + 1 < total ? "Siguiente Ejercicio →" : "Ver Resultados del Nivel 🏆"}
         </button>`
      : "";

    return `
      <div>
        <div class="exercise-topbar">
          <div>
            <span class="section-header-tag" style="margin-bottom: 0;">Seccion 4 &bull; Practica Evaluable</span>
          </div>
          <strong>Ejercicio ${idx + 1} de ${total}</strong>
        </div>

        <p class="exercise-question">${idx + 1}. ${exercise.question}</p>

        ${exerciseImageHtml}

        ${inputHtml}

        <div class="exercise-actions">
          <button
            class="btn btn-secondary"
            onclick="App.handleValidateExercise(${level.id}, ${idx})"
            ${validateBtnDisabled}
          >
            Validar respuesta
          </button>
          ${nextBtnHtml}
        </div>

        ${feedbackHtml}
      </div>
    `;
  }

  // Resumen al terminar los ejercicios de un nivel
  function renderLevelResultsBox(level, prog) {
    return `
      <div class="results-summary">
        <span class="unit-badge" style="background-color: var(--color-secondary);">Nivel Finalizado</span>
        <h2 style="margin-bottom: 0.5rem;">Resultados: ${level.title}</h2>
        <p style="color: var(--color-accent-soft);">
          Tu progreso y calificacion han sido guardados automaticamente en este navegador.
        </p>

        <div class="results-stats">
          <div class="stat-card">
            <strong>${prog.hits}</strong>
            <span>Aciertos</span>
          </div>
          <div class="stat-card">
            <strong>${prog.errors}</strong>
            <span>Errores</span>
          </div>
          <div class="stat-card">
            <strong>${prog.scorePercent}%</strong>
            <span>Calificacion</span>
          </div>
          <div class="stat-card">
            <strong>Completado</strong>
            <span>Estado Final</span>
          </div>
        </div>

        <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
          <button class="btn btn-secondary" onclick="App.handleRetryLevel(${level.id})">
            Reintentar ejercicios del nivel
          </button>
          <button class="btn btn-primary" style="border: 1px solid var(--color-accent-soft);" onclick="App.navigate('unit', ${level.unitId})">
            Continuar en la Unidad →
          </button>
        </div>
      </div>
    `;
  }

  // Vista de seguimiento y calificaciones
  function renderProgressView() {
    const stats = ProgressManager.getGlobalStats();

    const rowsHtml = CURRICULUM_DATA.units
      .map((unit) => {
        const levelsRows = unit.levels
          .map((lvl) => {
            const p = ProgressManager.getLevelProgress(lvl.id);
            const pct = ProgressManager.getLevelInternalPercent(lvl.id);
            return `
              <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.85rem 0; border-bottom: 1px solid #D5E0E0; flex-wrap: wrap; gap: 0.75rem;">
                <div>
                  <strong>${lvl.title}</strong>
                  <div style="font-size: 0.85rem; color: #52717A;">
                    Aciertos: ${p.hits} | Errores: ${p.errors} | Calificacion ejercicios: ${p.scorePercent}%
                  </div>
                </div>
                <div style="display: flex; align-items: center; gap: 1rem;">
                  <span class="status-badge status-${p.status}">${formatStatusLabel(p.status)}</span>
                  <strong>${pct}%</strong>
                  <button class="btn btn-outline" style="padding: 0.45rem 0.9rem;" onclick="App.navigate('level', ${unit.id}, ${lvl.id})">
                    Abrir
                  </button>
                </div>
              </div>
            `;
          })
          .join("");

        return `
          <article class="content-card" style="margin-bottom: 1.5rem;">
            <h2 style="color: var(--color-primary-dark); margin-bottom: 0.5rem;">${unit.title}</h2>
            ${levelsRows}
          </article>
        `;
      })
      .join("");

    return `
      <section class="hero-banner">
        <h1>Seguimiento Academico y Progreso</h1>
        <p>Consulta tu rendimiento detallado por unidad, nivel y ejercicios evaluados.</p>
        <div class="progress-card">
          <div class="progress-header">
            <span>Avance Total del Curso (${stats.completedLevels}/${stats.totalLevels} niveles)</span>
            <span>${stats.percent}%</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width: ${stats.percent}%;"></div>
          </div>
        </div>
      </section>

      ${rowsHtml}

      <div style="text-align: right; margin-top: 1.5rem;">
        <button class="btn btn-outline" onclick="App.handleResetAll()">
          🗑️ Reiniciar todo el progreso guardado
        </button>
      </div>
    `;
  }

  // Vista informativa
  function renderAboutView() {
    return `
      <section class="content-card">
        <span class="unit-badge">Informacion Academica</span>
        <h1 style="color: var(--color-primary-dark); margin-bottom: 1rem;">
          Acerca de la Plataforma de Circuitos Electricos en CD
        </h1>
        <p style="margin-bottom: 1rem;">
          Esta herramienta educativa fue disenada para facilitar el aprendizaje gradual de los
          principios de analisis de circuitos electricos en corriente directa mediante una estructura
          modular de <strong>3 unidades y 6 niveles progresivos</strong>.
        </p>
        <ul class="topic-list">
          <li><strong>Aprendizaje estructurado:</strong> Cada nivel integra teoria breve, formulario clave y un ejemplo resuelto paso a paso.</li>
          <li><strong>Evaluacion formativa:</strong> Ejercicios interactivos de opcion multiple y calculo numerico con tolerancia de redondeo.</li>
          <li><strong>Retroalimentacion inteligente:</strong> Sistema de dos intentos con pistas orientadoras y solucion detallada.</li>
          <li><strong>Persistencia automatica:</strong> Todo tu avance se conserva localmente en tu navegador sin requerir conexion a servidores externos.</li>
        </ul>
        <div style="margin-top: 1.5rem;">
          <button class="btn btn-primary" onclick="App.navigate('home')">
            Comenzar a estudiar →
          </button>
        </div>
      </section>
    `;
  }

  // Manejadores de eventos
  function handleToggleReading(levelId, sectionKey) {
    ProgressManager.toggleReading(levelId, sectionKey);
    render();
  }

  function handleValidateExercise(levelId, exerciseIndex) {
    let rawAnswer = null;
    const radioSelected = document.querySelector('input[name="exercise-option"]:checked');
    const numericInput = document.getElementById("numeric-answer-input");

    if (radioSelected) {
      rawAnswer = radioSelected.value;
    } else if (numericInput) {
      rawAnswer = numericInput.value;
    }

    const result = ValidationEngine.evaluateAnswer(levelId, exerciseIndex, rawAnswer);

    if (!result.validInput) {
      alert(result.message);
      return;
    }

    currentFeedback = result;
    render();
  }

  function handleNextExercise(levelId) {
    const prog = ProgressManager.getLevelProgress(levelId);
    if (prog.currentExerciseIndex + 1 < prog.exercises.length) {
      prog.currentExerciseIndex += 1;
      ProgressManager.updateAndSaveLevel(levelId, prog);
    }
    currentFeedback = null;
    render();
  }

  function handleRetryLevel(levelId) {
    ProgressManager.resetLevelExercises(levelId);
    currentFeedback = null;
    render();
  }

  function handleResetAll() {
    const confirmReset = confirm(
      "Estas seguro de que deseas borrar todo tu progreso y reiniciar los 6 niveles?"
    );
    if (confirmReset) {
      ProgressManager.resetAllProgress();
      navigate("home");
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    render();
  });

  return {
    navigate,
    handleToggleReading,
    handleValidateExercise,
    handleNextExercise,
    handleRetryLevel,
    handleResetAll
  };
})();
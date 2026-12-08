/**
 * ============================================================================
 * ARCHIVO: js/validation.js
 * DESCRIPCION: Evalua las respuestas del estudiante, aplica tolerancia numerica,
 *              gestiona los intentos (maximo 2) y devuelve retroalimentacion.
 * ============================================================================
 */

const ValidationEngine = (() => {
  function parseNumericInput(rawValue) {
    if (rawValue === null || rawValue === undefined) return NaN;
    const normalized = String(rawValue)
      .trim()
      .replace(",", ".")
      .replace(/[^0-9.-]/g, "");
    return normalized === "" ? NaN : Number(normalized);
  }

  function evaluateAnswer(levelId, exerciseIndex, rawUserAnswer) {
    let exerciseDef = null;
    CURRICULUM_DATA.units.forEach((u) => {
      u.levels.forEach((l) => {
        if (l.id === levelId) {
          exerciseDef = l.exercises[exerciseIndex];
        }
      });
    });

    if (!exerciseDef) {
      return { validInput: false, message: "Error: Ejercicio no encontrado." };
    }

    const levelProgress = ProgressManager.getLevelProgress(levelId);
    const exProgress = levelProgress.exercises[exerciseIndex];

    if (exProgress.completed) {
      return {
        validInput: true,
        alreadyCompleted: true,
        isCorrect: exProgress.correct,
        levelProgress
      };
    }

    let isCorrect = false;

    if (exerciseDef.type === "multiple") {
      if (rawUserAnswer === null || rawUserAnswer === undefined || rawUserAnswer === "") {
        return {
          validInput: false,
          message: "Por favor selecciona una opcion antes de validar."
        };
      }
      const selectedIndex = Number(rawUserAnswer);
      isCorrect = selectedIndex === exerciseDef.answer;
      exProgress.userAnswer = selectedIndex;
    } else if (exerciseDef.type === "numeric") {
      const numericValue = parseNumericInput(rawUserAnswer);
      if (isNaN(numericValue)) {
        return {
          validInput: false,
          message: "Por favor ingresa un valor numerico valido."
        };
      }
      const tolerance = exerciseDef.tolerance !== undefined ? exerciseDef.tolerance : 0.05;
      isCorrect = Math.abs(numericValue - exerciseDef.answer) <= tolerance;
      exProgress.userAnswer = numericValue;
    }

    exProgress.attempts += 1;

    let feedbackType = "";
    let feedbackTitle = "";
    let feedbackDetail = "";
    let showProcedure = false;

    if (isCorrect) {
      exProgress.completed = true;
      exProgress.correct = true;
      feedbackType = "correct";
      feedbackTitle = "✅ Respuesta correcta";
      feedbackDetail = "Excelente trabajo. Puedes avanzar al siguiente ejercicio.";
      showProcedure = true;
    } else if (exProgress.attempts === 1) {
      feedbackType = "hint";
      feedbackTitle = "❌ Respuesta incorrecta (Intento 1 de 2)";
      feedbackDetail = `Pista: ${exerciseDef.hint}`;
      showProcedure = false;
    } else {
      exProgress.completed = true;
      exProgress.correct = false;
      feedbackType = "incorrect";
      feedbackTitle = "❌ Respuesta incorrecta (Intento 2 de 2 agotado)";
      feedbackDetail = `La respuesta correcta es: ${
        exerciseDef.type === "multiple"
          ? exerciseDef.options[exerciseDef.answer]
          : `${exerciseDef.answer} ${exerciseDef.unit || ""}`
      }`;
      showProcedure = true;
    }

    const updatedLevel = ProgressManager.updateAndSaveLevel(levelId, levelProgress);

    return {
      validInput: true,
      isCorrect,
      feedbackType,
      feedbackTitle,
      feedbackDetail,
      showProcedure,
      procedureText: exerciseDef.procedure,
      exerciseCompleted: exProgress.completed,
      levelProgress: updatedLevel
    };
  }

  return {
    evaluateAnswer
  };
})();
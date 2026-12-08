/**
 * ============================================================================
 * ARCHIVO: js/progress.js
 * DESCRIPCION: Gestiona el almacenamiento persistente en localStorage y realiza
 *              los calculos de progreso por nivel, por unidad y global.
 * ============================================================================
 */

const ProgressManager = (() => {
  const STORAGE_KEY = "circuitos_cd_plataforma_progreso_v1";

  function createDefaultLevelState(exerciseCount) {
    const exercises = [];
    for (let i = 0; i < exerciseCount; i++) {
      exercises.push({
        completed: false,
        correct: false,
        attempts: 0,
        userAnswer: null
      });
    }

    return {
      status: "pendiente",
      readings: {
        theory: false,
        formulas: false,
        example: false
      },
      currentExerciseIndex: 0,
      exercises: exercises,
      hits: 0,
      errors: 0,
      scorePercent: 0,
      exercisesFinished: false
    };
  }

  function createInitialState() {
    const state = {
      levels: {}
    };

    CURRICULUM_DATA.units.forEach((unit) => {
      unit.levels.forEach((level) => {
        state.levels[level.id] = createDefaultLevelState(level.exercises.length);
      });
    });

    return state;
  }

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        const initial = createInitialState();
        saveState(initial);
        return initial;
      }
      const parsed = JSON.parse(saved);

      CURRICULUM_DATA.units.forEach((unit) => {
        unit.levels.forEach((level) => {
          if (!parsed.levels[level.id]) {
            parsed.levels[level.id] = createDefaultLevelState(level.exercises.length);
          }
        });
      });

      return parsed;
    } catch (error) {
      console.error("Error leyendo localStorage, reiniciando progreso:", error);
      return createInitialState();
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error("No se pudo guardar en localStorage:", error);
    }
  }

  function getLevelProgress(levelId) {
    const state = loadState();
    return state.levels[levelId];
  }

  function updateAndSaveLevel(levelId, levelData) {
    const state = loadState();

    let hits = 0;
    let errors = 0;
    let answeredCount = 0;

    levelData.exercises.forEach((ex) => {
      if (ex.completed) {
        answeredCount++;
        if (ex.correct) {
          hits++;
        } else {
          errors++;
        }
      }
    });

    levelData.hits = hits;
    levelData.errors = errors;
    levelData.exercisesFinished = answeredCount === levelData.exercises.length;
    levelData.scorePercent = Math.round((hits / levelData.exercises.length) * 100);

    const anyReadingDone =
      levelData.readings.theory ||
      levelData.readings.formulas ||
      levelData.readings.example;
    const anyExerciseStarted =
      answeredCount > 0 || levelData.exercises.some((ex) => ex.attempts > 0);

    if (levelData.exercisesFinished) {
      levelData.status = "completado";
    } else if (anyReadingDone || anyExerciseStarted) {
      levelData.status = "en_progreso";
    } else {
      levelData.status = "pendiente";
    }

    state.levels[levelId] = levelData;
    saveState(state);
    return levelData;
  }

  function toggleReading(levelId, sectionKey) {
    const levelData = getLevelProgress(levelId);
    levelData.readings[sectionKey] = !levelData.readings[sectionKey];
    return updateAndSaveLevel(levelId, levelData);
  }

  // Ponderacion interna del nivel: Teoria 20%, Formulas 20%, Ejemplo 20%, Ejercicios 40%
  function getLevelInternalPercent(levelId) {
    const data = getLevelProgress(levelId);
    let percent = 0;
    if (data.readings.theory) percent += 20;
    if (data.readings.formulas) percent += 20;
    if (data.readings.example) percent += 20;

    const completedEx = data.exercises.filter((e) => e.completed).length;
    const exWeight = 40 / data.exercises.length;
    percent += completedEx * exWeight;

    return Math.round(percent);
  }

  function getUnitPercent(unitId) {
    const unit = CURRICULUM_DATA.units.find((u) => u.id === unitId);
    if (!unit || unit.levels.length === 0) return 0;

    let sum = 0;
    unit.levels.forEach((lvl) => {
      sum += getLevelInternalPercent(lvl.id);
    });

    return Math.round(sum / unit.levels.length);
  }

  function getGlobalStats() {
    const state = loadState();
    let totalLevels = 0;
    let completedLevels = 0;
    let inProgressLevels = 0;

    CURRICULUM_DATA.units.forEach((unit) => {
      unit.levels.forEach((lvl) => {
        totalLevels++;
        const status = state.levels[lvl.id].status;
        if (status === "completado") completedLevels++;
        if (status === "en_progreso") inProgressLevels++;
      });
    });

    const percent = totalLevels > 0 ? Math.round((completedLevels / totalLevels) * 100) : 0;

    let globalStatusText = "Sin iniciar";
    if (completedLevels === totalLevels && totalLevels > 0) {
      globalStatusText = "Curso Completado";
    } else if (completedLevels > 0 || inProgressLevels > 0) {
      globalStatusText = "En Progreso";
    }

    return {
      totalLevels,
      completedLevels,
      inProgressLevels,
      percent,
      globalStatusText
    };
  }

  function resetAllProgress() {
    const fresh = createInitialState();
    saveState(fresh);
    return fresh;
  }

  function resetLevelExercises(levelId) {
    const levelData = getLevelProgress(levelId);
    levelData.currentExerciseIndex = 0;
    levelData.exercises = levelData.exercises.map(() => ({
      completed: false,
      correct: false,
      attempts: 0,
      userAnswer: null
    }));
    return updateAndSaveLevel(levelId, levelData);
  }

  return {
    getLevelProgress,
    updateAndSaveLevel,
    toggleReading,
    getLevelInternalPercent,
    getUnitPercent,
    getGlobalStats,
    resetAllProgress,
    resetLevelExercises
  };
})();
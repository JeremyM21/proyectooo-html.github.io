const PROGRESS_KEY = "ds_html_progress";
const QUIZ_KEY = "ds_html_quiz_scores";
const SETTINGS_KEY = "ds_html_settings";

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch (e) {
    console.error("No se pudo leer localStorage para", key, e);
    return fallback;
  }
}

function writeJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function getProgress() {
  return readJSON(PROGRESS_KEY, { completed: [] });
}

function markCompleted(temaId) {
  const state = getProgress();
  if (!state.completed.includes(temaId)) {
    state.completed.push(temaId);
    writeJSON(PROGRESS_KEY, state);
  }
  return state.completed;
}

function isCompleted(temaId) {
  return getProgress().completed.includes(temaId);
}

function getQuizScores() {
  return readJSON(QUIZ_KEY, {});
}

function saveQuizScore(nivel, score, total) {
  const data = getQuizScores();
  data[nivel] = {
    score,
    total,
    date: new Date().toISOString().slice(0, 10)
  };
  writeJSON(QUIZ_KEY, data);
  return data;
}

function resetProgress() {
  localStorage.removeItem(PROGRESS_KEY);
  localStorage.removeItem(QUIZ_KEY);
}

function getSettings() {
  return readJSON(SETTINGS_KEY, { theme: "light" });
}

function saveSettings(settings) {
  writeJSON(SETTINGS_KEY, settings);
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
}

function setTheme(theme) {
  const settings = getSettings();
  settings.theme = theme;
  saveSettings(settings);
  applyTheme(theme);
}

window.storageAPI = {
  getProgress,
  markCompleted,
  isCompleted,
  getQuizScores,
  saveQuizScore,
  resetProgress,
  getSettings,
  saveSettings,
  setTheme,
  applyTheme
};


const MATERIAS_KEY = 'agenda_materias';
const EXAMENES_KEY = 'agenda_examenes';

function loadFromStorage(key, defaultValue = []) {
  if (typeof window === 'undefined') return defaultValue;
  try {
    const stored = window.localStorage.getItem(key);
    if (!stored) return defaultValue;
    return JSON.parse(stored);
  } catch (error) {
    console.error('Error leyendo desde localStorage', error);
    return defaultValue;
  }
}

function saveToStorage(key, value) {
  if (typeof window === 'undefined') return;
  try {
    const serialized = JSON.stringify(value);
    window.localStorage.setItem(key, serialized);
  } catch (error) {
    console.error('Error guardando en localStorage', error);
  }
}


export function loadMaterias() {
  return loadFromStorage(MATERIAS_KEY, []);
}

export function saveMaterias(materias) {
  saveToStorage(MATERIAS_KEY, materias);
}

export function loadExamenes() {
  return loadFromStorage(EXAMENES_KEY, []);
}

export function saveExamenes(examenes) {
  saveToStorage(EXAMENES_KEY, examenes);
}

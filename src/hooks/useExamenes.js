import { useState, useEffect } from 'react';
import { loadExamenes, saveExamenes } from '../services/storageService.js';

export function useExamenes() {
  const [examenes, setExamenes] = useState(() =>
    loadExamenes()
  );

  useEffect(() => {
    saveExamenes(examenes);
  }, [examenes]);

  const agregarExamen = (nuevoExamen) => {
    setExamenes((prev) => [
      ...prev,
      {
        ...nuevoExamen,
        id: Date.now(),
      },
    ]);
  };

  const eliminarExamen = (id) => {
    setExamenes((prev) => prev.filter((examen) => examen.id !== id));
  };

  return {
    examenes,
    agregarExamen,
    eliminarExamen,
  };
}

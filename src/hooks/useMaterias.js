import { useState, useEffect } from 'react';
import { loadMaterias, saveMaterias } from '../services/storageService.js';

export function useMaterias() {
  const [materias, setMaterias] = useState(() =>
    loadMaterias()
  );

  useEffect(() => {
    saveMaterias(materias);
  }, [materias]);

  const agregarMateria = (nuevaMateria) => {
    setMaterias((prev) => [
      ...prev,
      {
        ...nuevaMateria,
        id: Date.now(),
      },
    ]);
  };

  const eliminarMateria = (id) => {
    setMaterias((prev) => prev.filter((materia) => materia.id !== id));
  };

  return {
    materias,
    agregarMateria,
    eliminarMateria,
  };
}

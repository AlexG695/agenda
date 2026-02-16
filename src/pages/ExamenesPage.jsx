import { useState } from 'react';
import { useExamenes } from '../hooks/useExamenes.js';
import ExamenCard from '../components/ExamenCard.jsx';

function ExamenesPage() {
  const { examenes, agregarExamen, eliminarExamen } = useExamenes();

  const [form, setForm] = useState({
    materia: '',
    fecha: '',
    aula: '',
    nota: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.materia.trim() || !form.fecha) return;
    agregarExamen(form);
    setForm({
      materia: '',
      fecha: '',
      aula: '',
      nota: '',
    });
  };

  return (
    <section>
      <h2 className="section-title">Exámenes</h2>

      <form className="form" onSubmit={handleSubmit}>
        <input
          className="input"
          type="text"
          name="materia"
          placeholder="Materia"
          value={form.materia}
          onChange={handleChange}
        />
        <input
          className="input"
          type="date"
          name="fecha"
          value={form.fecha}
          onChange={handleChange}
        />
        <input
          className="input"
          type="text"
          name="aula"
          placeholder="Aula"
          value={form.aula}
          onChange={handleChange}
        />
        <input
          className="input"
          type="text"
          name="nota"
          placeholder="Nota (opcional)"
          value={form.nota}
          onChange={handleChange}
        />
        <button className="btn btn-primary" type="submit">
          Agregar examen
        </button>
      </form>

      <div className="cards-grid">
        {examenes.map((examen) => (
          <ExamenCard
            key={examen.id}
            materia={examen.materia}
            fecha={examen.fecha}
            aula={examen.aula}
            nota={examen.nota}
            onDelete={() => eliminarExamen(examen.id)}
          />
        ))}
      </div>
    </section>
  );
}

export default ExamenesPage;

import { useState } from 'react';
import { useMaterias } from '../hooks/useMaterias.js';
import MateriaCard from '../components/MateriaCard.jsx';

function MateriasPage() {
  const { materias, agregarMateria, eliminarMateria } = useMaterias();

  const [form, setForm] = useState({
    nombre: '',
    docente: '',
    horario: '',
    aula: '',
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
    if (!form.nombre.trim()) return;
    agregarMateria(form);
    setForm({
      nombre: '',
      docente: '',
      horario: '',
      aula: '',
    });
  };

  return (
    <section>
      <h2 className="section-title">Materias</h2>

      <form className="form" onSubmit={handleSubmit}>
        <input
          className="input"
          type="text"
          name="nombre"
          placeholder="Nombre de la materia"
          value={form.nombre}
          onChange={handleChange}
        />
        <input
          className="input"
          type="text"
          name="docente"
          placeholder="Docente"
          value={form.docente}
          onChange={handleChange}
        />
        <input
          className="input"
          type="text"
          name="horario"
          placeholder="Horario (ej. Lun 10:00 - 11:30)"
          value={form.horario}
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
        <button className="btn btn-primary" type="submit">
          Agregar materia
        </button>
      </form>

      <div className="cards-grid">
        {materias.map((materia) => (
          <MateriaCard
            key={materia.id}
            nombre={materia.nombre}
            docente={materia.docente}
            horario={materia.horario}
            aula={materia.aula}
            onDelete={() => eliminarMateria(materia.id)}
          />
        ))}
      </div>
    </section>
  );
}

export default MateriasPage;

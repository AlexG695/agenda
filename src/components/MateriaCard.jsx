function MateriaCard({ nombre, docente, horario, aula, onDelete }) {
  return (
    <article className="card">
      <h3 className="card-title">{nombre}</h3>
      <p className="card-text"><strong>Docente:</strong> {docente}</p>
      <p className="card-text"><strong>Horario:</strong> {horario}</p>
      <p className="card-text"><strong>Aula:</strong> {aula}</p>
      <button className="btn btn-danger" onClick={onDelete}>
        Eliminar
      </button>
    </article>
  );
}

export default MateriaCard;

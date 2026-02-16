import { formatDate } from '../services/formatDate.js';

function ExamenCard({ materia, fecha, aula, nota, onDelete }) {
  return (
    <article className="card">
      <h3 className="card-title">{materia}</h3>
      <p className="card-text"><strong>Fecha:</strong> {formatDate(fecha)}</p>
      <p className="card-text"><strong>Aula:</strong> {aula}</p>
      {nota && (
        <p className="card-text"><strong>Nota:</strong> {nota}</p>
      )}
      <button className="btn btn-danger" onClick={onDelete}>
        Eliminar
      </button>
    </article>
  );
}

export default ExamenCard;

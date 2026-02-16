import { useState } from 'react';
import Header from './components/Header.jsx';
import MateriasPage from './pages/MateriasPage.jsx';
import ExamenesPage from './pages/ExamenesPage.jsx';

function App() {
  const [currentPage, setCurrentPage] = useState('materias');

  const renderPage = () => {
    if (currentPage === 'materias') return <MateriasPage />;
    if (currentPage === 'examenes') return <ExamenesPage />;
    return <MateriasPage />;
  };

  return (
    <div className="app-container">
      <Header />
      <nav className="nav-tabs">
        <button
          className={currentPage === 'materias' ? 'tab active' : 'tab'}
          onClick={() => setCurrentPage('materias')}
        >
          Materias
        </button>
        <button
          className={currentPage === 'examenes' ? 'tab active' : 'tab'}
          onClick={() => setCurrentPage('examenes')}
        >
          Exámenes
        </button>
      </nav>
      <main className="main-content">
        {renderPage()}
      </main>
    </div>
  );
}

export default App;

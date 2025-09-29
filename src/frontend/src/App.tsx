import { useState } from 'react';
import InscripcionForm from './components/InscripcionForm';
import PagosList from './components/PagosList';
import PagoForm from './components/PagoForm';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState<'inscripciones' | 'pagos'>('inscripciones');

  return (
    <div className="App">
      <header style={{ backgroundColor: '#201954ff', padding: '20px', textAlign: 'center' }}>
        <h1>🏫 Sistema Universitario</h1>
        <p>Prototipo de Microservicios</p>
        
        {/* Navegación */}
        <div style={{ marginTop: '20px' }}>
          <button
            onClick={() => setActiveTab('inscripciones')}
            style={{
              padding: '10px 20px',
              margin: '0 5px',
              backgroundColor: activeTab === 'inscripciones' ? '#007bff' : '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              fontSize: '16px'
            }}
          >
            📝 Inscripciones
          </button>
          <button
            onClick={() => setActiveTab('pagos')}
            style={{
              padding: '10px 20px',
              margin: '0 5px',
              backgroundColor: activeTab === 'pagos' ? '#007bff' : '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              fontSize: '16px'
            }}
          >
            💳 Pagos
          </button>
        </div>
      </header>
      
      <main style={{ padding: '20px', minHeight: '500px' }}>
        {activeTab === 'inscripciones' ? (
          <InscripcionForm />
        ) : (
          <>
            <PagoForm />
            <PagosList />
          </>
        )}
      </main>
      
      <footer style={{ backgroundColor: '#1c334aff', padding: '20px', textAlign: 'center', marginTop: '40px' }}>
        <p>&copy; 2024 Sistema Universitario - Prototipo</p>
      </footer>
    </div>
  );
}

export default App;


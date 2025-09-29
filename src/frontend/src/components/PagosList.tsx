import React, { useState, useEffect } from 'react';

interface Pago {
  id: number;
  estudiante: string;
  carrera: string;
  monto: number;
  fecha: string;
  estado: string;
  metodo: string;
}

interface PagosResponse {
  message: string;
  total: number;
  pagos: Pago[];
}

const PagosList: React.FC = () => {
  const [pagos, setPagos] = useState<Pago[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchPagos();
  }, []);

  const fetchPagos = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:3000/api/pagos/pagos');
      if (!response.ok) {
        let errorMsg = `Error API Gateway: ${response.status} ${response.statusText}`;
        // Si falla, intentar directamente al servicio
        const directResponse = await fetch('http://localhost:3002/pagos');
        if (!directResponse.ok) {
          errorMsg += ` | Error Servicio Pagos: ${directResponse.status} ${directResponse.statusText}`;
          setError(errorMsg);
          return;
        }
        const data: PagosResponse = await directResponse.json();
        setPagos(data.pagos);
      } else {
        const data: PagosResponse = await response.json();
        setPagos(data.pagos);
      }
    } catch (err: any) {
      setError('Error al cargar los pagos: ' + (err?.message || String(err)));
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const getEstadoColor = (estado: string) => {
    switch (estado.toLowerCase()) {
      case 'completado':
        return { backgroundColor: '#d4edda', color: '#155724', border: '1px solid #c3e6cb' };
      case 'pendiente':
        return { backgroundColor: '#fff3cd', color: '#856404', border: '1px solid #ffeaa7' };
      case 'rechazado':
        return { backgroundColor: '#f8d7da', color: '#721c24', border: '1px solid #f5c6cb' };
      default:
        return { backgroundColor: '#e2e3e5', color: '#383d41', border: '1px solid #d6d8db' };
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '20px' }}>
        <div>Cargando pagos...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ textAlign: 'center', padding: '20px', color: 'red' }}>
        <div>Error: {error}</div>
        <button 
          onClick={fetchPagos}
          style={{
            marginTop: '10px',
            padding: '8px 16px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Reintentar
        </button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2>💳 Gestión de Pagos</h2>
        <button 
          onClick={fetchPagos}
          style={{
            padding: '8px 16px',
            backgroundColor: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          🔄 Actualizar
        </button>
      </div>

      <div style={{ 
        backgroundColor: '#f8f9fa', 
        padding: '15px', 
        borderRadius: '8px', 
        marginBottom: '20px',
        border: '1px solid #dee2e6'
      }}>
        <strong>📊 Resumen:</strong> {pagos.length} pagos encontrados
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ 
          width: '100%', 
          borderCollapse: 'collapse',
          backgroundColor: 'white',
          borderRadius: '8px',
          overflow: 'hidden',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <thead>
            <tr style={{ backgroundColor: '#007bff', color: 'white' }}>
              <th style={{ padding: '12px', textAlign: 'left' }}>ID</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Estudiante</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Carrera</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Monto</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Fecha</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Estado</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Método</th>
            </tr>
          </thead>
          <tbody>
            {pagos.map((pago) => (
              <tr key={pago.id} style={{ borderBottom: '1px solid #dee2e6' }}>
                <td style={{ padding: '12px' }}>{pago.id}</td>
                <td style={{ padding: '12px', fontWeight: '500' }}>{pago.estudiante}</td>
                <td style={{ padding: '12px' }}>{pago.carrera}</td>
                <td style={{ padding: '12px', fontWeight: '600', color: '#28a745' }}>
                  ${pago.monto.toLocaleString()}
                </td>
                <td style={{ padding: '12px' }}>{pago.fecha}</td>
                <td style={{ padding: '12px' }}>
                  <span style={{
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontSize: '12px',
                    fontWeight: '600',
                    ...getEstadoColor(pago.estado)
                  }}>
                    {pago.estado}
                  </span>
                </td>
                <td style={{ padding: '12px' }}>{pago.metodo}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {pagos.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px', color: '#6c757d' }}>
          <div>📭 No hay pagos registrados</div>
        </div>
      )}
    </div>
  );
};

export default PagosList;

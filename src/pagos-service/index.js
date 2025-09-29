

const express = require('express');
require('dotenv').config();
const cors = require('cors');
const admin = require('firebase-admin');

const serviceAccount = require('../../microservicios-c337f-firebase-adminsdk-fbsvc-654a9bfe2b.json');
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});
const db = admin.firestore();


const app = express();
const PORT = 3002;


// Middleware para CORS
app.use(cors());
// Middleware para parsear JSON
app.use(express.json());

// Endpoint de salud del servicio
app.get('/', (req, res) => {
  res.json({ message: 'Servicio de Pagos funcionando' });
});

// Endpoint para ver todos los pagos
app.get('/pagos', async (req, res) => {
  try {
    const pagosSnapshot = await db.collection('pagos').get();
    const pagos = pagosSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json({
      message: 'Lista de pagos',
      total: pagos.length,
      pagos
    });
  } catch (error) {
    console.error('Error al consultar pagos en Firebase:', error);
    res.status(500).json({ error: 'Error al consultar pagos en Firebase' });
  }
});

// Endpoint para ver un pago específico
app.get('/pagos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const pagoEjemplo = {
    id: id,
    estudiante: "Ejemplo Estudiante",
    carrera: "Ingeniería Civil",
    monto: 1800.00,
    fecha: "2024-01-18",
    estado: "Completado",
    metodo: "Tarjeta de Débito",
    detalles: {
      numeroTransaccion: "TXN" + id.toString().padStart(6, '0'),
      banco: "Banco Nacional",
      referencia: "REF" + Math.random().toString(36).substr(2, 9).toUpperCase()
    }
  };
  
  res.json({
    message: `Pago #${id}`,
    pago: pagoEjemplo
  });
});

// Endpoint para procesar pagos
app.post('/pagos', async (req, res) => {
  try {
    const pagoData = req.body;
    // Guardar el pago en Firestore
    const docRef = await db.collection('pagos').add(pagoData);
    res.json({ 
      message: 'Pago guardado en Firebase',
      id: docRef.id,
      data: pagoData 
    });
  } catch (error) {
    console.error('Error en pago:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

app.listen(PORT, () => {
  console.log(`Servicio de Pagos ejecutándose en puerto ${PORT}`);
});


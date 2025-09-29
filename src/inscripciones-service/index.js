
const express = require('express');
const axios = require('axios');
require('dotenv').config();
const admin = require('firebase-admin');

const serviceAccount = require('../../microservicios-c337f-firebase-adminsdk-fbsvc-654a9bfe2b.json');
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});
const db = admin.firestore();

const app = express();
const PORT = 3001;

// Middleware para parsear JSON
app.use(express.json());

// Endpoint de salud del servicio
app.get('/', (req, res) => {
  res.json({ message: 'Servicio de Inscripciones funcionando' });
});

// Endpoint para crear inscripciones
app.post('/inscripciones', async (req, res) => {
  try {
    const inscripcionData = req.body;
    // Guardar inscripción en Firestore
    const docRef = await db.collection('inscripciones').add(inscripcionData);
    res.json({ 
      message: 'Inscripción guardada en Firebase',
      id: docRef.id,
      data: inscripcionData 
    });
  } catch (error) {
    console.error('Error en inscripción:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

app.listen(PORT, () => {
  console.log(`Servicio de Inscripciones ejecutándose en puerto ${PORT}`);
});


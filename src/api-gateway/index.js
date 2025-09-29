
const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const cors = require('cors');


const app = express();
const PORT = 3000;


// Middleware para CORS
app.use(cors());
// Middleware para parsear JSON
app.use(express.json());

// Proxy para el servicio de inscripciones
app.use('/api/inscripciones', createProxyMiddleware({
  target: 'http://localhost:3001',
  changeOrigin: true,
  pathRewrite: {
    '^/api/inscripciones': ''
  }
}));

// Proxy para el servicio de pagos
app.use('/api/pagos', createProxyMiddleware({
  target: 'http://localhost:3002',
  changeOrigin: true,
  pathRewrite: {
    '^/api/pagos': ''
  }
}));

// Endpoint de salud del API Gateway
app.get('/', (req, res) => {
  res.json({ 
    message: 'API Gateway funcionando',
    services: {
      inscripciones: 'http://localhost:3001',
      pagos: 'http://localhost:3002'
    }
  });
});

app.listen(PORT, () => {
  console.log(`API Gateway ejecutándose en puerto ${PORT}`);
});


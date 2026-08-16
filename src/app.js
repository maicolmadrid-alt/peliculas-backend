const express = require('express');
const cors = require('cors');

const app = express();

// Middlewares globales
app.use(cors());
app.use(express.json());

// Ruta de prueba para verificar que la API funciona
app.get('/api/health', (req, res) => {
  res.status(200).json({
    ok: true,
    message: 'API de películas funcionando'
  });
});

module.exports = app;
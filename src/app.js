const express = require('express');
const cors = require('cors');
const directorRoutes = require('./routes/director.routes');
const productoraRoutes = require('./routes/productora.routes');
const tipoRoutes = require('./routes/tipo.routes');
const mediaRoutes = require('./routes/media.routes');

const generoRoutes = require('./routes/genero.routes');
const errorHandler = require('./middlewares/error.middleware');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.status(200).json({
    ok: true,
    message: 'API de películas funcionando'
  });
});

app.use('/api/generos', generoRoutes);
app.use('/api/directores', directorRoutes);
app.use('/api/productoras', productoraRoutes);
app.use('/api/tipos', tipoRoutes);
app.use('/api/media', mediaRoutes);

app.use((req, res) => {
  res.status(404).json({
    ok: false,
    message: 'Ruta no encontrada'
  });
});

app.use(errorHandler);

module.exports = app;
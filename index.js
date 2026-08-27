const express = require('express');
const { connect } = require('./utils/db');
const cinemaRoutes = require('./routes/cinema_routes');
const movieRoutes = require('./routes/movies_routes');
connect();

const PORT = 3000;
const server = express();

server.use(express.json());
server.use(express.urlencoded({ extended: true }));

// Conexión de endpoints
server.use('/movies', movieRoutes);
server.use('/cinemas', cinemaRoutes);

// Manejo de 404 para rutas inexistentes
server.use((req, res, next) => {
  const error = new Error('Ruta no encontrada');
  error.status = 404;
  return next(error);
});

// Manejo global de errores (500)
server.use((err, req, res, next) => {
  return res.status(err.status || 500).json({
    message: err.message || 'Error interno del servidor',
    error: err.stack
  });
});

server.listen(PORT, () => {
  console.log(`Servidor iniciado en http://localhost:${PORT}`);
});
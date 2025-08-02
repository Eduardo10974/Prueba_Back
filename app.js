const express = require('express');
const bodyParser = require('body-parser');
const postRoutes = require('./routes/postRoute');
const userRoutes = require('./routes/userRoute');
const cors = require('cors');

const app = express();

// Middlewares
app.use(cors({
  origin: ['https://dynamic-mochi-b33c44.netlify.app'], // URL de tu frontend
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true, // Si necesitas cookies o autenticación
}));
app.use(express.json()); // Esto es necesario

// Routes
app.use('/posts', postRoutes);
app.use('/users', userRoutes);

// Manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Algo salió mal!');
});

module.exports = app;
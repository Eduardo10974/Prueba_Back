const app = require('./app');
const connectDB = require('./config/conexion');
const port = process.env.PORT || 3000;

// Conectar a la base de datos
connectDB();

app.listen(port, () => {
  console.log(`Servidor corriendo en el puerto: ${port}`);
});
import express from 'express';
import cors from 'cors';
import contactRoutes from './routes/contact.routes';

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas de Hidrosolar
app.use('/api/contact', contactRoutes);

// Ruta de prueba para ver que el server esté vivo
app.get('/', (req, res) => {
  res.send('API de Hidrosolar funcionando ☀️');
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
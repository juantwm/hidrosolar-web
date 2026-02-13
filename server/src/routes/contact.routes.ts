import { Router } from 'express';
import { prisma } from '../prisma';
const router = Router();

router.post('/', async (req, res) => {
  try {
    const { nombre, empresa, telefono, email, mensaje } = req.body;

    // 1. Validación básica para que no lleguen leads vacíos
    if (!nombre || !telefono || !email || !mensaje) {
      return res.status(400).json({ error: 'Faltan campos obligatorios' });
    }

    // 2. Guardar en PostgreSQL (usando el modelo WebContact de Prisma)
    const newLead = await prisma.webContact.create({
      data: {
        nombre,
        empresa: empresa || null, // La empresa es opcional
        telefono,
        email,
        mensaje
      }
    });

    res.status(201).json({ message: 'Consulta recibida con éxito', lead: newLead });
  } catch (error) {
    console.error('Error al guardar el contacto:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

export default router;
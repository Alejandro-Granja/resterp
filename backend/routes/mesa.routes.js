import express from 'express';
import {
  create,
  getAll,
  getById,
  update,
  remove
} from '../controllers/mesa.controller.js';

import { authMiddleware } from '../middlewares/auth.middleware.js';
import { verificarRol } from '../middlewares/role.middleware.js';

const router = express.Router();

// Crear mesa
router.post('/', authMiddleware, verificarRol(["admin"]), create);

// Listar mesas
router.get('/', authMiddleware, getAll);

// Obtener por ID
router.get('/:id', authMiddleware, getById);

// Actualizar mesa
router.put('/:id', authMiddleware, verificarRol(["admin"]), update);

// Eliminar mesa
router.delete('/:id', authMiddleware, verificarRol(["admin"]), remove);

export default router;
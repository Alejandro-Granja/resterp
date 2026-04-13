import express from 'express';
import {
  create,
  getAll,
  getById,
  remove
} from '../controllers/venta.controller.js';

import { authMiddleware } from '../middlewares/auth.middleware.js';

const router = express.Router();

// ✅ Crear venta
router.post('/', authMiddleware, create);

// ✅ Obtener todas
router.get('/', authMiddleware, getAll);

// ✅ Obtener por ID
router.get('/:id', authMiddleware, getById);

// ✅ Eliminar
router.delete('/:id', authMiddleware, remove);

export default router;
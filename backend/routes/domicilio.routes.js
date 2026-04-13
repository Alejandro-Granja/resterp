import express from 'express';
import {
  create,
  getAll,
  getById,
  updateEstado,
  remove
} from '../controllers/domicilio.controller.js';

import { authMiddleware } from '../middlewares/auth.middleware.js';

const router = express.Router();

// ✅ CRUD
router.post('/', authMiddleware, create);
router.get('/', authMiddleware, getAll);
router.get('/:id', authMiddleware, getById);
router.delete('/:id', authMiddleware, remove);

// 🔥 Estado (endpoint clave)
router.patch('/:id/estado', authMiddleware, updateEstado);

export default router;
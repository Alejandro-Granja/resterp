import express from 'express';
import {
  create,
  getAll,
  getById,
  update,
  remove
} from '../controllers/tiquetera.controller.js';

import { authMiddleware } from '../middlewares/auth.middleware.js';
import { verificarRol } from '../middlewares/role.middleware.js';

const router = express.Router();

// Crear
router.post('/', authMiddleware, verificarRol(["admin"]), create);

// Listar
router.get('/', authMiddleware, getAll);

// Obtener por ID
router.get('/:id', authMiddleware, getById);

// Actualizar
router.put('/:id', authMiddleware, verificarRol(["admin"]), update);

// Eliminar
router.delete('/:id', authMiddleware, verificarRol(["admin"]), remove);

export default router;
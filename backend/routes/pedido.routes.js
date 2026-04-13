import express from 'express';
import {
  create,
  getAll,
  getById,
  update,
  remove
} from '../controllers/pedido.controller.js';

import { authMiddleware } from '../middlewares/auth.middleware.js';
import { verificarRol } from '../middlewares/role.middleware.js';

const router = express.Router();

// Crear pedido
router.post('/', authMiddleware, verificarRol(["admin", "cajero"]), create);

// Listar pedidos
router.get('/', authMiddleware, getAll);

// Obtener por ID
router.get('/:id', authMiddleware, getById);

// Actualizar estado (cocina)
router.put('/:id', authMiddleware, verificarRol(["admin", "cocina"]), update);

// Eliminar
router.delete('/:id', authMiddleware, verificarRol(["admin"]), remove);

export default router;
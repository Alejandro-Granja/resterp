import express from 'express';
import {
  create,
  getAll,
  getById,
  update,
  remove
} from '../controllers/proveedor.controller.js';

import { authMiddleware } from '../middlewares/auth.middleware.js';
import { verificarRol } from '../middlewares/role.middleware.js';

const router = express.Router();

// Crear proveedor
router.post('/', authMiddleware, verificarRol(["admin"]), create);

// Listar proveedores
router.get('/', authMiddleware, getAll);

// Obtener por ID
router.get('/:id', authMiddleware, getById);

// Actualizar proveedor
router.put('/:id', authMiddleware, verificarRol(["admin"]), update);

// Eliminar proveedor
router.delete('/:id', authMiddleware, verificarRol(["admin"]), remove);

export default router;
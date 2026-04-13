import express from 'express';
import {
  create,
  getAll,
  getByProducto,
  update,
  remove
} from '../controllers/inventario.controller.js';

import { authMiddleware } from '../middlewares/auth.middleware.js';
import { verificarRol } from '../middlewares/role.middleware.js';

const router = express.Router();

// Crear inventario
router.post('/', authMiddleware, verificarRol(["admin"]), create);

// Obtener todo el inventario
router.get('/', authMiddleware, getAll);

// Obtener inventario por producto
router.get('/:producto_id', authMiddleware, getByProducto);

// Actualizar inventario
router.put('/:producto_id', authMiddleware, verificarRol(["admin"]), update);

// Eliminar inventario
router.delete('/:producto_id', authMiddleware, verificarRol(["admin"]), remove);

// 🔥 EXPORTACIÓN CORRECTA
export default router;
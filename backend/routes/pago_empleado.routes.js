import express from 'express';
import {
  create,
  getAll,
  getById,
  update,
  remove
} from '../controllers/pago_empleado.controller.js';

import { authMiddleware } from '../middlewares/auth.middleware.js';
import { verificarRol } from '../middlewares/role.middleware.js';

const router = express.Router();

// Crear pago
router.post('/', authMiddleware, verificarRol(["admin"]), create);

// Listar pagos
router.get('/', authMiddleware, getAll);

// Obtener por ID
router.get('/:id', authMiddleware, getById);

// Actualizar pago
router.put('/:id', authMiddleware, verificarRol(["admin"]), update);

// Eliminar pago
router.delete('/:id', authMiddleware, verificarRol(["admin"]), remove);

export default router;
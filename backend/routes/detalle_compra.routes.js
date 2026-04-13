import express from 'express';
import {
  crearDetalleCompra,
  obtenerDetalles,
  obtenerDetallePorId,
  eliminarDetalle
} from '../controllers/detalle_compra.controller.js';

import { authMiddleware } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.post('/', authMiddleware, crearDetalleCompra);
router.get('/', authMiddleware, obtenerDetalles);
router.get('/:id', authMiddleware, obtenerDetallePorId);
router.delete('/:id', authMiddleware, eliminarDetalle);

export default router;
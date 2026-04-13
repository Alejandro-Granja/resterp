import express from 'express';
import {
  crear,
  getAll,
  getById,
  remove
} from '../controllers/detalle_venta.controller.js';

import { authMiddleware } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.post('/', authMiddleware, crear);
router.get('/', authMiddleware, getAll);
router.get('/:id', authMiddleware, getById);
router.delete('/:id', authMiddleware, remove);

export default router;
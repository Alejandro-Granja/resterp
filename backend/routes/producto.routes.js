import express from 'express';
import * as productoController from '../controllers/producto.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';

const router = express.Router();

// 🔒 Todas protegidas
router.post('/', authMiddleware, productoController.create);
router.get('/', authMiddleware, productoController.getAll);
router.get('/:id', authMiddleware, productoController.getById);
router.put('/:id', authMiddleware, productoController.update);
router.delete('/:id', authMiddleware, productoController.remove);

export default router;
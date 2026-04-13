import express from 'express';
import {
  create,
  getAll,
  getById,
  update,
  remove
} from '../controllers/categoria.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { verificarRol } from '../middlewares/role.middleware.js';

const router = express.Router();

router.post('/',      authMiddleware, verificarRol(['admin']), create);
router.get('/',       authMiddleware, getAll);
router.get('/:id',    authMiddleware, getById);
router.put('/:id',    authMiddleware, verificarRol(['admin']), update);
router.delete('/:id', authMiddleware, verificarRol(['admin']), remove);

export default router;

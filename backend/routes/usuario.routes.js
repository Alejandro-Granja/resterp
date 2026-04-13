import express from 'express';
import {
  register,
  login,
  getAll,
  getById,
  update,
  remove
} from '../controllers/usuario.controller.js';

import { authMiddleware } from '../middlewares/auth.middleware.js';
import { verificarRol } from '../middlewares/role.middleware.js';

const router = express.Router();

// 🔐 Auth
router.post('/register', register);
router.post('/login', login);

// 👥 CRUD
router.get('/', authMiddleware, verificarRol(["admin"]), getAll);
router.get('/:id', authMiddleware, getById);
router.put('/:id', authMiddleware, update);
router.delete('/:id', authMiddleware, verificarRol(["admin"]), remove);

export default router;
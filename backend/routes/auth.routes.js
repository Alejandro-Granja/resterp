import express from 'express';
import {
  login,
  register,
  solicitarReset,
  verificarReset,
  resetContrasena,
} from '../controllers/auth.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';

const router = express.Router();

// ─── Autenticación ────────────────────────────────────────────
router.post('/login',    login);
router.post('/register', register);

// ─── Recuperación de contraseña ──────────────────────────────
// Paso 1: solicitar código (recibe email)
router.post('/reset/solicitar',  solicitarReset);

// Paso 2: verificar código (recibe email + codigo)
router.post('/reset/verificar',  verificarReset);

// Paso 3: nueva contraseña (recibe email + codigo + nueva_contrasena)
router.post('/reset/nueva',      resetContrasena);

// ─── Perfil (protegida) ───────────────────────────────────────
router.get('/perfil', authMiddleware, (req, res) => {
  res.json({ usuario: req.usuario });
});

export default router;

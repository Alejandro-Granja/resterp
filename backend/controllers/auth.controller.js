import {
  loginUsuario,
  registrarUsuario,
  solicitarRecuperacion,
  verificarCodigo,
  resetearContrasena,
} from '../services/auth.service.js';

// ─── LOGIN ────────────────────────────────────────────────────
export const login = async (req, res) => {
  try {
    const { email, contrasena } = req.body;
    if (!email || !contrasena)
      return res.status(400).json({ error: 'Email y contraseña son requeridos' });

    const data = await loginUsuario(email, contrasena);
    res.json(data);
  } catch (error) {
    res.status(401).json({ error: error.message });
  }
};

// ─── REGISTER ─────────────────────────────────────────────────
export const register = async (req, res) => {
  try {
    const { nombre, email, contrasena, rol_id } = req.body;
    const data = await registrarUsuario(nombre, email, contrasena, rol_id);
    res.status(201).json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// ─── SOLICITAR CÓDIGO DE RECUPERACIÓN ────────────────────────
export const solicitarReset = async (req, res) => {
  try {
    const { email } = req.body;
    const data = await solicitarRecuperacion(email);
    res.json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// ─── VERIFICAR CÓDIGO ─────────────────────────────────────────
export const verificarReset = async (req, res) => {
  try {
    const { email, codigo } = req.body;
    const data = await verificarCodigo(email, codigo);
    res.json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// ─── RESETEAR CONTRASEÑA ──────────────────────────────────────
export const resetContrasena = async (req, res) => {
  try {
    const { email, codigo, nueva_contrasena } = req.body;
    const data = await resetearContrasena(email, codigo, nueva_contrasena);
    res.json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

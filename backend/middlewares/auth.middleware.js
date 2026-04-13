import { verificarToken } from '../utils/jwt.js';

export const authMiddleware = (req, res, next) => {
  try {
    let token = req.headers.authorization;

    if (!token) {
      return res.status(401).json({ error: 'No autorizado' });
    }

    // 🔥 SOPORTE PARA "Bearer TOKEN"
    if (token.startsWith('Bearer ')) {
      token = token.split(' ')[1];
    }

    const decoded = verificarToken(token);

    if (!decoded) {
      return res.status(401).json({ error: 'Token inválido' });
    }

    req.usuario = decoded;

    next();
  } catch (error) {
    res.status(401).json({ error: error.message });
  }
};
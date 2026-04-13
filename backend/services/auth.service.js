import pool from '../config/db.js';
import { hashPassword, comparePassword } from '../utils/hash.js';
import { generarToken } from '../utils/jwt.js';

// ─── LOGIN ───────────────────────────────────────────────────
export const loginUsuario = async (email, contrasena) => {
  const result = await pool.query(
    `SELECT u.*, r.nombre AS rol_nombre
     FROM usuarios u
     JOIN roles r ON u.rol_id = r.id_roles
     WHERE u.email = $1`,
    [email]
  );

  if (result.rows.length === 0) throw new Error('Usuario no encontrado');

  const usuario = result.rows[0];

  if (usuario.estado === false) throw new Error('Usuario inactivo. Contacta al administrador.');

  const passwordValido = await comparePassword(contrasena, usuario.contrasena);
  if (!passwordValido) throw new Error('Contraseña incorrecta');

  const token = generarToken(usuario);

  return {
    token,
    usuario: {
      id_usuarios: usuario.id_usuarios,
      nombre:      usuario.nombre,
      email:       usuario.email,
      rol:         usuario.rol_nombre,
    },
  };
};

// ─── REGISTER ────────────────────────────────────────────────
export const registrarUsuario = async (nombre, email, contrasena, rol_id = 2) => {
  // Validaciones
  if (!nombre?.trim()) throw new Error('El nombre es requerido');
  if (!email?.trim())  throw new Error('El email es requerido');
  if (!contrasena)     throw new Error('La contraseña es requerida');
  if (contrasena.length < 6) throw new Error('La contraseña debe tener al menos 6 caracteres');

  // Email único
  const existe = await pool.query(
    'SELECT id_usuarios FROM usuarios WHERE email = $1',
    [email.toLowerCase().trim()]
  );
  if (existe.rows.length > 0) throw new Error('El email ya está registrado');

  // Validar que el rol exista
  const rolExiste = await pool.query(
    'SELECT id_roles FROM roles WHERE id_roles = $1',
    [rol_id]
  );
  if (rolExiste.rows.length === 0) throw new Error('Rol inválido');

  const hash = await hashPassword(contrasena);

  const result = await pool.query(
    `INSERT INTO usuarios (nombre, email, contrasena, rol_id, estado)
     VALUES ($1, $2, $3, $4, TRUE)
     RETURNING id_usuarios, nombre, email, rol_id`,
    [nombre.trim(), email.toLowerCase().trim(), hash, rol_id]
  );

  return result.rows[0];
};

// ─── RECUPERAR CONTRASEÑA: solicitar código ──────────────────
export const solicitarRecuperacion = async (email) => {
  if (!email?.trim()) throw new Error('El email es requerido');

  const result = await pool.query(
    'SELECT id_usuarios, nombre FROM usuarios WHERE email = $1 AND estado = TRUE',
    [email.toLowerCase().trim()]
  );

  // Por seguridad, siempre respondemos igual aunque el email no exista
  if (result.rows.length === 0) {
    return { mensaje: 'Si el email existe en el sistema, recibirás el código de recuperación.' };
  }

  const usuario = result.rows[0];

  // Invalidar tokens anteriores del mismo usuario
  await pool.query(
    'UPDATE password_reset_tokens SET usado = TRUE WHERE usuario_id = $1 AND usado = FALSE',
    [usuario.id_usuarios]
  );

  // Generar código de 6 dígitos
  const codigo = Math.floor(100000 + Math.random() * 900000).toString();

  await pool.query(
    `INSERT INTO password_reset_tokens (usuario_id, token, expira_en)
     VALUES ($1, $2, NOW() + INTERVAL '15 minutes')`,
    [usuario.id_usuarios, codigo]
  );

  // En producción aquí enviarías el email.
  // Por ahora lo retornamos en la respuesta para el sistema interno.
  return {
    mensaje: 'Código de recuperación generado.',
    codigo,           // ← mostrar en UI (sistema interno sin email)
    nombre: usuario.nombre,
    expira_en: '15 minutos',
  };
};

// ─── RECUPERAR CONTRASEÑA: verificar código ──────────────────
export const verificarCodigo = async (email, codigo) => {
  if (!email || !codigo) throw new Error('Email y código son requeridos');

  const result = await pool.query(
    `SELECT prt.id, prt.usuario_id, prt.expira_en, prt.usado
     FROM password_reset_tokens prt
     JOIN usuarios u ON u.id_usuarios = prt.usuario_id
     WHERE u.email = $1
       AND prt.token = $2
       AND prt.usado = FALSE
     ORDER BY prt.creado_en DESC
     LIMIT 1`,
    [email.toLowerCase().trim(), codigo.trim()]
  );

  if (result.rows.length === 0) throw new Error('Código incorrecto o ya utilizado');

  const tokenRow = result.rows[0];

  if (new Date() > new Date(tokenRow.expira_en)) {
    throw new Error('El código ha expirado. Solicita uno nuevo.');
  }

  return { valido: true, token_id: tokenRow.id, usuario_id: tokenRow.usuario_id };
};

// ─── RECUPERAR CONTRASEÑA: nueva contraseña ──────────────────
export const resetearContrasena = async (email, codigo, nuevaContrasena) => {
  if (!nuevaContrasena)            throw new Error('La nueva contraseña es requerida');
  if (nuevaContrasena.length < 6)  throw new Error('La contraseña debe tener al menos 6 caracteres');

  // Verificar código nuevamente
  const { usuario_id, token_id } = await verificarCodigo(email, codigo);

  // Cambiar contraseña
  const hash = await hashPassword(nuevaContrasena);
  await pool.query(
    'UPDATE usuarios SET contrasena = $1 WHERE id_usuarios = $2',
    [hash, usuario_id]
  );

  // Marcar token como usado
  await pool.query(
    'UPDATE password_reset_tokens SET usado = TRUE WHERE id = $1',
    [token_id]
  );

  return { mensaje: 'Contraseña actualizada exitosamente.' };
};

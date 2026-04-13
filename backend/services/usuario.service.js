import db from '../config/db.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const query = (...args) =>
  db.query ? db.query(...args) : db.default.query(...args);


// 🔐 REGISTER
export const register = async ({ nombre, email, contrasena, rol_id }) => {

  if (!nombre || !email || !contrasena) {
    throw new Error('Datos incompletos');
  }

  // verificar email único
  const exists = await query(
    'SELECT * FROM usuarios WHERE email = $1',
    [email]
  );

  if (exists.rows.length > 0) {
    throw new Error('El email ya está registrado');
  }

  // hash contraseña
  const hash = await bcrypt.hash(contrasena, 10);

  const { rows } = await query(
    `INSERT INTO usuarios (nombre, email, contrasena, rol_id)
     VALUES ($1, $2, $3, $4)
     RETURNING id_usuarios, nombre, email, rol_id`,
    [nombre, email, hash, rol_id || 2] // 2 = cajero por defecto
  );

  return rows[0];
};


// 🔐 LOGIN
export const login = async ({ email, contrasena }) => {

  const { rows } = await query(
    'SELECT * FROM usuarios WHERE email = $1',
    [email]
  );

  const user = rows[0];

  if (!user) {
    throw new Error('Usuario no encontrado');
  }

  const valid = await bcrypt.compare(contrasena, user.contrasena);

  if (!valid) {
    throw new Error('Contraseña incorrecta');
  }

  // token
  const token = jwt.sign(
    {
      id:     user.id_usuarios,
      nombre: user.nombre,
      email:  user.email,
      rol:    user.rol_id
    },
    process.env.JWT_SECRET || 'secret',
    { expiresIn: '8h' }
  );

  return {
    token,
    usuario: {
      id_usuarios: user.id_usuarios,
      nombre: user.nombre,
      email: user.email,
      rol_id: user.rol_id
    }
  };
};


// Obtener todos
export const getAll = async () => {
  const { rows } = await query(
    `SELECT u.id_usuarios, u.nombre, u.email, u.estado, r.nombre AS rol
     FROM usuarios u
     JOIN roles r ON r.id_roles = u.rol_id`
  );
  return rows;
};


// Obtener por ID
export const getById = async (id) => {
  const { rows } = await query(
    `SELECT id_usuarios, nombre, email, rol_id, estado
     FROM usuarios
     WHERE id_usuarios = $1`,
    [id]
  );
  return rows[0];
};


// Actualizar
export const update = async (id, { nombre, email, contrasena, rol_id, estado }) => {

  let hash = null;

  if (contrasena) {
    hash = await bcrypt.hash(contrasena, 10);
  }

  const { rows } = await query(
    `UPDATE usuarios
     SET nombre = COALESCE($1, nombre),
         email = COALESCE($2, email),
         contrasena = COALESCE($3, contrasena),
         rol_id = COALESCE($4, rol_id),
         estado = COALESCE($5, estado)
     WHERE id_usuarios = $6
     RETURNING id_usuarios, nombre, email, rol_id, estado`,
    [nombre, email, hash, rol_id, estado, id]
  );

  return rows[0];
};


// Eliminar
export const remove = async (id) => {
  await query(
    'DELETE FROM usuarios WHERE id_usuarios = $1',
    [id]
  );
};
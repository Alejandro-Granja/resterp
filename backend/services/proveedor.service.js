import pool from '../config/db.js';

export const getAll = async () => {
  const { rows } = await pool.query(`SELECT * FROM proveedores ORDER BY nombre`);
  return rows;
};

export const getById = async (id) => {
  const { rows } = await pool.query(`SELECT * FROM proveedores WHERE id_proveedores = $1`, [id]);
  return rows[0];
};

export const create = async ({ nombre, telefono, direccion, email }) => {
  if (!nombre) throw new Error('El nombre es obligatorio');
  const { rows } = await pool.query(
    `INSERT INTO proveedores (nombre, telefono, direccion, email) VALUES ($1, $2, $3, $4) RETURNING *`,
    [nombre, telefono, direccion, email]
  );
  return rows[0];
};

export const update = async (id, { nombre, telefono, direccion, email }) => {
  const { rows } = await pool.query(
    `UPDATE proveedores
     SET nombre = COALESCE($1, nombre), telefono = COALESCE($2, telefono),
         direccion = COALESCE($3, direccion), email = COALESCE($4, email)
     WHERE id_proveedores = $5 RETURNING *`,
    [nombre, telefono, direccion, email, id]
  );
  return rows[0];
};

export const remove = async (id) => {
  await pool.query(`DELETE FROM proveedores WHERE id_proveedores = $1`, [id]);
};

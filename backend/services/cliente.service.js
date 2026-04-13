import pool from '../config/db.js';

export const crearCliente = async (nombre, telefono, direccion, tipo_cliente) => {
  const result = await pool.query(
    `INSERT INTO clientes (nombre, telefono, direccion, tipo_cliente) VALUES ($1, $2, $3, $4) RETURNING *`,
    [nombre, telefono, direccion, tipo_cliente]
  );
  return result.rows[0];
};

export const obtenerClientes = async () => {
  const result = await pool.query(`SELECT * FROM clientes ORDER BY id_clientes ASC`);
  return result.rows;
};

export const obtenerClientePorId = async (id) => {
  const result = await pool.query(`SELECT * FROM clientes WHERE id_clientes = $1`, [id]);
  if (result.rows.length === 0) throw new Error('Cliente no encontrado');
  return result.rows[0];
};

export const actualizarCliente = async (id, nombre, telefono, direccion, tipo_cliente) => {
  const result = await pool.query(
    `UPDATE clientes
     SET nombre = COALESCE($1, nombre), telefono = COALESCE($2, telefono),
         direccion = COALESCE($3, direccion), tipo_cliente = COALESCE($4, tipo_cliente)
     WHERE id_clientes = $5 RETURNING *`,
    [nombre, telefono, direccion, tipo_cliente, id]
  );
  if (result.rows.length === 0) throw new Error('Cliente no encontrado');
  return result.rows[0];
};

export const eliminarCliente = async (id) => {
  const result = await pool.query(`DELETE FROM clientes WHERE id_clientes = $1 RETURNING *`, [id]);
  if (result.rows.length === 0) throw new Error('Cliente no encontrado');
  return result.rows[0];
};

import pool from '../config/db.js';

export const crearVenta = async ({ cliente_id, usuario_id }) => {
  const result = await pool.query(
    `INSERT INTO ventas (cliente_id, usuario_id, total) VALUES ($1, $2, 0) RETURNING *`,
    [cliente_id, usuario_id]
  );
  return result.rows[0];
};

export const obtenerVentas = async () => {
  const result = await pool.query(`SELECT * FROM ventas ORDER BY id_ventas DESC`);
  return result.rows;
};

export const obtenerVentaPorId = async (id) => {
  const result = await pool.query(`SELECT * FROM ventas WHERE id_ventas = $1`, [id]);
  return result.rows[0];
};

export const eliminarVenta = async (id) => {
  const result = await pool.query(`DELETE FROM ventas WHERE id_ventas = $1 RETURNING *`, [id]);
  return result.rows[0];
};

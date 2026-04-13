import pool from '../config/db.js';

export const crearCompra = async (proveedor_id, usuario_id, fecha, total) => {
  const result = await pool.query(
    `INSERT INTO compras (proveedor_id, usuario_id, fecha, total) VALUES ($1, $2, $3, $4) RETURNING *`,
    [proveedor_id, usuario_id, fecha, total]
  );
  return result.rows[0];
};

export const obtenerCompras = async () => {
  const result = await pool.query(
    `SELECT c.*, p.nombre AS proveedor_nombre, u.nombre AS usuario_nombre
     FROM compras c
     LEFT JOIN proveedores p ON c.proveedor_id = p.id_proveedores
     LEFT JOIN usuarios u ON c.usuario_id = u.id_usuarios
     ORDER BY c.id_compras DESC`
  );
  return result.rows;
};

export const obtenerCompraPorId = async (id) => {
  const result = await pool.query(
    `SELECT c.*, p.nombre AS proveedor_nombre, u.nombre AS usuario_nombre
     FROM compras c
     LEFT JOIN proveedores p ON c.proveedor_id = p.id_proveedores
     LEFT JOIN usuarios u ON c.usuario_id = u.id_usuarios
     WHERE c.id_compras = $1`,
    [id]
  );
  if (result.rows.length === 0) throw new Error('Compra no encontrada');
  return result.rows[0];
};

export const actualizarCompra = async (id, proveedor_id, usuario_id, fecha, total) => {
  const result = await pool.query(
    `UPDATE compras SET proveedor_id = $1, usuario_id = $2, fecha = $3, total = $4
     WHERE id_compras = $5 RETURNING *`,
    [proveedor_id, usuario_id, fecha, total, id]
  );
  if (result.rows.length === 0) throw new Error('Compra no encontrada');
  return result.rows[0];
};

export const eliminarCompra = async (id) => {
  const result = await pool.query(`DELETE FROM compras WHERE id_compras = $1 RETURNING *`, [id]);
  if (result.rows.length === 0) throw new Error('Compra no encontrada');
  return result.rows[0];
};

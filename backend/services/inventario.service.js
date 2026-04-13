import pool from '../config/db.js';

export const getAll = async () => {
  const { rows } = await pool.query(
    `SELECT i.*, p.nombre, p.stock
     FROM inventario i
     JOIN productos p ON p.id_productos = i.producto_id
     ORDER BY i.id_inventario`
  );
  return rows;
};

export const getByProducto = async (producto_id) => {
  const { rows } = await pool.query(
    `SELECT i.*, p.nombre, p.stock
     FROM inventario i
     JOIN productos p ON p.id_productos = i.producto_id
     WHERE i.producto_id = $1`,
    [producto_id]
  );
  return rows[0];
};

export const create = async ({ producto_id, stock_minimo }) => {
  const producto = await pool.query(`SELECT id_productos FROM productos WHERE id_productos = $1`, [producto_id]);
  if (producto.rows.length === 0) throw new Error('El producto no existe');

  const exists = await pool.query(`SELECT id_inventario FROM inventario WHERE producto_id = $1`, [producto_id]);
  if (exists.rows.length > 0) throw new Error('Ya existe inventario para este producto');

  const { rows } = await pool.query(
    `INSERT INTO inventario (producto_id, stock_minimo) VALUES ($1, $2) RETURNING *`,
    [producto_id, stock_minimo || 5]
  );
  return rows[0];
};

export const update = async (producto_id, { stock_minimo }) => {
  const { rows } = await pool.query(
    `UPDATE inventario SET stock_minimo = $1, ultima_actualizacion = CURRENT_TIMESTAMP
     WHERE producto_id = $2 RETURNING *`,
    [stock_minimo, producto_id]
  );
  return rows[0];
};

export const remove = async (producto_id) => {
  await pool.query(`DELETE FROM inventario WHERE producto_id = $1`, [producto_id]);
};

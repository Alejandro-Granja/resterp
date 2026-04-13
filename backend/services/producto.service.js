import pool from '../config/db.js';

export const crearProducto = async (nombre, categoria_id, precio, disponible, stock = 0) => {
  const result = await pool.query(
    `INSERT INTO productos (nombre, categoria_id, precio, disponible, stock)
     VALUES ($1, $2, $3, $4, $5) RETURNING *`,
    [nombre, categoria_id, precio, disponible ?? true, stock]
  );
  return result.rows[0];
};

export const obtenerProductos = async () => {
  const result = await pool.query(
    `SELECT p.*, c.nombre AS categoria_nombre
     FROM productos p
     LEFT JOIN categorias c ON p.categoria_id = c.id_categorias
     ORDER BY p.id_productos ASC`
  );
  return result.rows;
};

export const obtenerProductoPorId = async (id) => {
  const result = await pool.query(`SELECT * FROM productos WHERE id_productos = $1`, [id]);
  if (result.rows.length === 0) throw new Error('Producto no encontrado');
  return result.rows[0];
};

export const actualizarProducto = async (id, nombre, categoria_id, precio, disponible, stock) => {
  const result = await pool.query(
    `UPDATE productos
     SET nombre = $1, categoria_id = $2, precio = $3, disponible = $4, stock = $5
     WHERE id_productos = $6 RETURNING *`,
    [nombre, categoria_id, precio, disponible, stock, id]
  );
  if (result.rows.length === 0) throw new Error('Producto no encontrado');
  return result.rows[0];
};

export const eliminarProducto = async (id) => {
  const result = await pool.query(`DELETE FROM productos WHERE id_productos = $1 RETURNING *`, [id]);
  if (result.rows.length === 0) throw new Error('Producto no encontrado');
  return result.rows[0];
};

export const reducirStock = async (productoId, cantidad) => {
  const result = await pool.query(
    `UPDATE productos SET stock = stock - $1 WHERE id_productos = $2 AND stock >= $1 RETURNING *`,
    [cantidad, productoId]
  );
  if (result.rows.length === 0) throw new Error('Stock insuficiente');
  return result.rows[0];
};

export const aumentarStock = async (productoId, cantidad) => {
  const result = await pool.query(
    `UPDATE productos SET stock = stock + $1 WHERE id_productos = $2 RETURNING *`,
    [cantidad, productoId]
  );
  if (result.rows.length === 0) throw new Error('Producto no encontrado');
  return result.rows[0];
};

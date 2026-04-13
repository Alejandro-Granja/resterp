import pool from '../config/db.js';

export const crearCategoria = async (nombre, descripcion) => {
  const result = await pool.query(
    `INSERT INTO categorias (nombre, descripcion) VALUES ($1, $2) RETURNING *`,
    [nombre, descripcion]
  );
  return result.rows[0];
};

export const obtenerCategorias = async () => {
  const result = await pool.query(`SELECT * FROM categorias ORDER BY id_categorias ASC`);
  return result.rows;
};

export const obtenerCategoriaPorId = async (id) => {
  const result = await pool.query(`SELECT * FROM categorias WHERE id_categorias = $1`, [id]);
  if (result.rows.length === 0) throw new Error('Categoría no encontrada');
  return result.rows[0];
};

export const actualizarCategoria = async (id, nombre, descripcion) => {
  const result = await pool.query(
    `UPDATE categorias SET nombre = $1, descripcion = $2 WHERE id_categorias = $3 RETURNING *`,
    [nombre, descripcion, id]
  );
  if (result.rows.length === 0) throw new Error('Categoría no encontrada');
  return result.rows[0];
};

export const eliminarCategoria = async (id) => {
  const result = await pool.query(`DELETE FROM categorias WHERE id_categorias = $1 RETURNING *`, [id]);
  if (result.rows.length === 0) throw new Error('Categoría no encontrada');
  return result.rows[0];
};

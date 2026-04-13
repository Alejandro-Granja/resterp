import pool from '../config/db.js';

export const crearDetalleCompra = async ({ compra_id, producto_id, descripcion, cantidad, precio_unitario }) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const subtotal = cantidad * precio_unitario;

    const result = await client.query(
      `INSERT INTO detalle_compras (compra_id, producto_id, descripcion, cantidad, precio_unitario, subtotal)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [compra_id, producto_id, descripcion, cantidad, precio_unitario, subtotal]
    );

    if (producto_id) {
      await client.query(
        `UPDATE productos SET stock = stock + $1 WHERE id_productos = $2`,
        [cantidad, producto_id]
      );
    }

    await client.query(
      `UPDATE compras SET total = (SELECT COALESCE(SUM(subtotal), 0) FROM detalle_compras WHERE compra_id = $1) WHERE id_compras = $1`,
      [compra_id]
    );

    await client.query('COMMIT');
    return result.rows[0];
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
};

export const obtenerDetalles = async () => {
  const result = await pool.query(`SELECT * FROM detalle_compras ORDER BY id_detalle_compras DESC`);
  return result.rows;
};

export const obtenerDetallePorId = async (id) => {
  const result = await pool.query(`SELECT * FROM detalle_compras WHERE id_detalle_compras = $1`, [id]);
  return result.rows[0];
};

export const eliminarDetalle = async (id) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const detalle = await client.query(`SELECT * FROM detalle_compras WHERE id_detalle_compras = $1`, [id]);
    if (detalle.rows.length === 0) throw new Error('Detalle no encontrado');
    const { producto_id, cantidad, compra_id } = detalle.rows[0];

    if (producto_id) {
      await client.query(`UPDATE productos SET stock = stock - $1 WHERE id_productos = $2`, [cantidad, producto_id]);
    }

    await client.query(`DELETE FROM detalle_compras WHERE id_detalle_compras = $1`, [id]);

    await client.query(
      `UPDATE compras SET total = (SELECT COALESCE(SUM(subtotal), 0) FROM detalle_compras WHERE compra_id = $1) WHERE id_compras = $1`,
      [compra_id]
    );

    await client.query('COMMIT');
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
};

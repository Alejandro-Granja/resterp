import pool from '../config/db.js';

export const crearDetalleVenta = async ({ venta_id, producto_id, cantidad, precio_unitario }) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // Validar venta
    const venta = await client.query(`SELECT id_ventas FROM ventas WHERE id_ventas = $1`, [venta_id]);
    if (venta.rows.length === 0) throw new Error('La venta no existe');

    // Verificar y reducir stock
    const stock = await client.query(
      `UPDATE productos SET stock = stock - $1 WHERE id_productos = $2 AND stock >= $1 RETURNING *`,
      [cantidad, producto_id]
    );
    if (stock.rows.length === 0) throw new Error('Stock insuficiente');

    const subtotal = cantidad * precio_unitario;
    const result = await client.query(
      `INSERT INTO detalle_ventas (venta_id, producto_id, cantidad, precio_unitario, subtotal)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [venta_id, producto_id, cantidad, precio_unitario, subtotal]
    );

    // Actualizar total de la venta
    await client.query(
      `UPDATE ventas SET total = (SELECT COALESCE(SUM(subtotal), 0) FROM detalle_ventas WHERE venta_id = $1) WHERE id_ventas = $1`,
      [venta_id]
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

export const obtenerDetallesVenta = async () => {
  const result = await pool.query(`SELECT * FROM detalle_ventas ORDER BY id_detalle_ventas DESC`);
  return result.rows;
};

export const obtenerDetalleVentaPorId = async (id) => {
  const result = await pool.query(`SELECT * FROM detalle_ventas WHERE id_detalle_ventas = $1`, [id]);
  return result.rows[0];
};

export const eliminarDetalleVenta = async (id) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const detalle = await client.query(`SELECT * FROM detalle_ventas WHERE id_detalle_ventas = $1`, [id]);
    if (detalle.rows.length === 0) throw new Error('Detalle no encontrado');
    const { producto_id, cantidad, venta_id } = detalle.rows[0];

    // Revertir stock
    await client.query(`UPDATE productos SET stock = stock + $1 WHERE id_productos = $2`, [cantidad, producto_id]);

    await client.query(`DELETE FROM detalle_ventas WHERE id_detalle_ventas = $1`, [id]);

    await client.query(
      `UPDATE ventas SET total = (SELECT COALESCE(SUM(subtotal), 0) FROM detalle_ventas WHERE venta_id = $1) WHERE id_ventas = $1`,
      [venta_id]
    );

    await client.query('COMMIT');
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
};

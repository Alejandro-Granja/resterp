import pool from '../config/db.js';

export const crearDomicilio = async ({ venta_id, cliente_id, direccion, telefono, observaciones, valor }) => {
  const venta = await pool.query(`SELECT id_ventas FROM ventas WHERE id_ventas = $1`, [venta_id]);
  if (venta.rows.length === 0) throw new Error('La venta no existe');

  const result = await pool.query(
    `INSERT INTO domicilios (venta_id, cliente_id, direccion, telefono, observaciones, valor, estado)
     VALUES ($1, $2, $3, $4, $5, $6, 'pendiente') RETURNING *`,
    [venta_id, cliente_id, direccion, telefono, observaciones, valor]
  );
  return result.rows[0];
};

export const obtenerDomicilios = async () => {
  const result = await pool.query(
    `SELECT d.*, v.total, c.nombre AS cliente
     FROM domicilios d
     LEFT JOIN ventas v ON d.venta_id = v.id_ventas
     LEFT JOIN clientes c ON d.cliente_id = c.id_clientes
     ORDER BY d.id_domicilios DESC`
  );
  return result.rows;
};

export const obtenerDomicilioPorId = async (id) => {
  const result = await pool.query(
    `SELECT d.*, v.total, c.nombre AS cliente
     FROM domicilios d
     LEFT JOIN ventas v ON d.venta_id = v.id_ventas
     LEFT JOIN clientes c ON d.cliente_id = c.id_clientes
     WHERE d.id_domicilios = $1`,
    [id]
  );
  return result.rows[0];
};

export const cambiarEstadoDomicilio = async (id, estado) => {
  const estadosValidos = ['pendiente', 'en_camino', 'entregado'];
  if (!estadosValidos.includes(estado)) throw new Error('Estado inválido');
  const result = await pool.query(
    `UPDATE domicilios SET estado = $1 WHERE id_domicilios = $2 RETURNING *`,
    [estado, id]
  );
  if (result.rows.length === 0) throw new Error('Domicilio no encontrado');
  return result.rows[0];
};

export const eliminarDomicilio = async (id) => {
  const result = await pool.query(`DELETE FROM domicilios WHERE id_domicilios = $1 RETURNING *`, [id]);
  if (result.rows.length === 0) throw new Error('Domicilio no encontrado');
  return result.rows[0];
};

import pool from '../config/db.js';

export const getAll = async () => {
  const { rows } = await pool.query(
    `SELECT p.*, m.numero AS mesa_numero
     FROM pedidos p
     LEFT JOIN mesas m ON m.id_mesas = p.mesa_id
     ORDER BY p.creado_en DESC`
  );
  return rows;
};

export const getById = async (id) => {
  const { rows } = await pool.query(
    `SELECT p.*, m.numero AS mesa_numero
     FROM pedidos p
     LEFT JOIN mesas m ON m.id_mesas = p.mesa_id
     WHERE p.id_pedidos = $1`,
    [id]
  );
  return rows[0];
};

export const create = async ({ venta_id, mesa_id, estado }) => {
  const venta = await pool.query(`SELECT id_ventas FROM ventas WHERE id_ventas = $1`, [venta_id]);
  if (venta.rows.length === 0) throw new Error('La venta no existe');

  if (mesa_id) {
    const mesa = await pool.query(`SELECT id_mesas FROM mesas WHERE id_mesas = $1`, [mesa_id]);
    if (mesa.rows.length === 0) throw new Error('La mesa no existe');
  }

  const { rows } = await pool.query(
    `INSERT INTO pedidos (venta_id, mesa_id, estado) VALUES ($1, $2, $3) RETURNING *`,
    [venta_id, mesa_id || null, estado || 'pendiente']
  );
  return rows[0];
};

export const update = async (id, { estado }) => {
  const estadosValidos = ['pendiente', 'preparando', 'listo', 'entregado'];
  if (estado && !estadosValidos.includes(estado)) throw new Error('Estado inválido');
  const { rows } = await pool.query(
    `UPDATE pedidos SET estado = COALESCE($1, estado) WHERE id_pedidos = $2 RETURNING *`,
    [estado, id]
  );
  return rows[0];
};

export const remove = async (id) => {
  await pool.query(`DELETE FROM pedidos WHERE id_pedidos = $1`, [id]);
};

import pool from '../config/db.js';

export const getAll = async () => {
  const { rows } = await pool.query(
    `SELECT t.*, c.nombre AS cliente_nombre
     FROM tiqueteras t
     JOIN clientes c ON c.id_clientes = t.cliente_id
     ORDER BY t.fecha_inicio DESC`
  );
  return rows;
};

export const getById = async (id) => {
  const { rows } = await pool.query(
    `SELECT t.*, c.nombre AS cliente_nombre
     FROM tiqueteras t
     JOIN clientes c ON c.id_clientes = t.cliente_id
     WHERE t.id_tiqueteras = $1`,
    [id]
  );
  return rows[0];
};

export const create = async ({ cliente_id, fecha_inicio, fecha_fin, estado_pago }) => {
  const cliente = await pool.query(`SELECT id_clientes FROM clientes WHERE id_clientes = $1`, [cliente_id]);
  if (cliente.rows.length === 0) throw new Error('El cliente no existe');

  const exists = await pool.query(`SELECT id_tiqueteras FROM tiqueteras WHERE cliente_id = $1`, [cliente_id]);
  if (exists.rows.length > 0) throw new Error('El cliente ya tiene una tiquetera');

  const { rows } = await pool.query(
    `INSERT INTO tiqueteras (cliente_id, fecha_inicio, fecha_fin, estado_pago) VALUES ($1, $2, $3, $4) RETURNING *`,
    [cliente_id, fecha_inicio, fecha_fin, estado_pago || 'pendiente']
  );
  return rows[0];
};

export const update = async (id, { cliente_id, fecha_inicio, fecha_fin, estado_pago }) => {
  const { rows } = await pool.query(
    `UPDATE tiqueteras
     SET cliente_id = COALESCE($1, cliente_id), fecha_inicio = COALESCE($2, fecha_inicio),
         fecha_fin = COALESCE($3, fecha_fin), estado_pago = COALESCE($4, estado_pago)
     WHERE id_tiqueteras = $5 RETURNING *`,
    [cliente_id, fecha_inicio, fecha_fin, estado_pago, id]
  );
  return rows[0];
};

export const remove = async (id) => {
  await pool.query(`DELETE FROM tiqueteras WHERE id_tiqueteras = $1`, [id]);
};

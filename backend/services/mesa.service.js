import pool from '../config/db.js';

export const getAll = async () => {
  const { rows } = await pool.query(`SELECT * FROM mesas ORDER BY numero`);
  return rows;
};

export const getById = async (id) => {
  const { rows } = await pool.query(`SELECT * FROM mesas WHERE id_mesas = $1`, [id]);
  return rows[0];
};

export const create = async ({ numero, capacidad, estado }) => {
  const exists = await pool.query(`SELECT id_mesas FROM mesas WHERE numero = $1`, [numero]);
  if (exists.rows.length > 0) throw new Error('Ya existe una mesa con ese número');
  const { rows } = await pool.query(
    `INSERT INTO mesas (numero, capacidad, estado) VALUES ($1, $2, $3) RETURNING *`,
    [numero, capacidad, estado || 'disponible']
  );
  return rows[0];
};

export const update = async (id, { numero, capacidad, estado }) => {
  if (numero) {
    const exists = await pool.query(`SELECT id_mesas FROM mesas WHERE numero = $1 AND id_mesas != $2`, [numero, id]);
    if (exists.rows.length > 0) throw new Error('El número de mesa ya está en uso');
  }
  const { rows } = await pool.query(
    `UPDATE mesas SET numero = COALESCE($1, numero), capacidad = COALESCE($2, capacidad), estado = COALESCE($3, estado)
     WHERE id_mesas = $4 RETURNING *`,
    [numero, capacidad, estado, id]
  );
  return rows[0];
};

export const remove = async (id) => {
  await pool.query(`DELETE FROM mesas WHERE id_mesas = $1`, [id]);
};

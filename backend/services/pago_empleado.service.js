import pool from '../config/db.js';

export const getAll = async () => {
  const { rows } = await pool.query(
    `SELECT p.*, e.nombre AS empleado_nombre
     FROM pagos_empleados p
     JOIN empleados e ON e.id_empleados = p.empleado_id
     ORDER BY p.fecha_pago DESC`
  );
  return rows;
};

export const getById = async (id) => {
  const { rows } = await pool.query(
    `SELECT p.*, e.nombre AS empleado_nombre
     FROM pagos_empleados p
     JOIN empleados e ON e.id_empleados = p.empleado_id
     WHERE p.id_pagos_empleados = $1`,
    [id]
  );
  return rows[0];
};

export const create = async ({ empleado_id, fecha_pago, monto, periodo }) => {
  const empleado = await pool.query(`SELECT id_empleados FROM empleados WHERE id_empleados = $1`, [empleado_id]);
  if (empleado.rows.length === 0) throw new Error('El empleado no existe');

  const { rows } = await pool.query(
    `INSERT INTO pagos_empleados (empleado_id, fecha_pago, monto, periodo) VALUES ($1, $2, $3, $4) RETURNING *`,
    [empleado_id, fecha_pago, monto, periodo]
  );
  return rows[0];
};

export const update = async (id, { empleado_id, fecha_pago, monto, periodo }) => {
  const { rows } = await pool.query(
    `UPDATE pagos_empleados
     SET empleado_id = COALESCE($1, empleado_id), fecha_pago = COALESCE($2, fecha_pago),
         monto = COALESCE($3, monto), periodo = COALESCE($4, periodo)
     WHERE id_pagos_empleados = $5 RETURNING *`,
    [empleado_id, fecha_pago, monto, periodo, id]
  );
  return rows[0];
};

export const remove = async (id) => {
  await pool.query(`DELETE FROM pagos_empleados WHERE id_pagos_empleados = $1`, [id]);
};

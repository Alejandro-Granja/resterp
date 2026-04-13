import pool from '../config/db.js';

export const crearEmpleado = async (nombre, cargo, salario, usuario_id) => {
  const result = await pool.query(
    `INSERT INTO empleados (nombre, cargo, salario, usuario_id) VALUES ($1, $2, $3, $4) RETURNING *`,
    [nombre, cargo, salario, usuario_id]
  );
  return result.rows[0];
};

export const obtenerEmpleados = async () => {
  const result = await pool.query(
    `SELECT e.*, u.nombre AS usuario_nombre
     FROM empleados e
     LEFT JOIN usuarios u ON e.usuario_id = u.id_usuarios
     ORDER BY e.id_empleados ASC`
  );
  return result.rows;
};

export const obtenerEmpleadoPorId = async (id) => {
  const result = await pool.query(
    `SELECT e.*, u.nombre AS usuario_nombre
     FROM empleados e
     LEFT JOIN usuarios u ON e.usuario_id = u.id_usuarios
     WHERE e.id_empleados = $1`,
    [id]
  );
  if (result.rows.length === 0) throw new Error('Empleado no encontrado');
  return result.rows[0];
};

export const actualizarEmpleado = async (id, nombre, cargo, salario, estado) => {
  const result = await pool.query(
    `UPDATE empleados SET nombre = $1, cargo = $2, salario = $3, estado = $4
     WHERE id_empleados = $5 RETURNING *`,
    [nombre, cargo, salario, estado, id]
  );
  if (result.rows.length === 0) throw new Error('Empleado no encontrado');
  return result.rows[0];
};

export const eliminarEmpleado = async (id) => {
  const result = await pool.query(
    `UPDATE empleados SET estado = false WHERE id_empleados = $1 RETURNING *`,
    [id]
  );
  if (result.rows.length === 0) throw new Error('Empleado no encontrado');
  return result.rows[0];
};

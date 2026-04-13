import {
  crearEmpleado,
  obtenerEmpleados,
  obtenerEmpleadoPorId,
  actualizarEmpleado,
  eliminarEmpleado
} from '../services/empleado.service.js';

// Crear
export const create = async (req, res) => {
  try {
    const { nombre, cargo, salario, usuario_id } = req.body;

    if (!nombre) {
      throw new Error('El nombre es obligatorio');
    }
    if (salario != null && salario < 0) {
      throw new Error('El salario no puede ser negativo');
    }

    const empleado = await crearEmpleado(nombre, cargo, salario, usuario_id);
    res.status(201).json(empleado);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Listar
export const getAll = async (req, res) => {
  try {
    const empleados = await obtenerEmpleados();
    res.json(empleados);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Obtener uno
export const getById = async (req, res) => {
  try {
    const empleado = await obtenerEmpleadoPorId(req.params.id);
    res.json(empleado);
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
};

// Actualizar
export const update = async (req, res) => {
  try {
    const { nombre, cargo, salario, estado } = req.body;

    if (salario != null && salario < 0) {
      throw new Error('El salario no puede ser negativo');
    }

    const empleado = await actualizarEmpleado(
      req.params.id,
      nombre,
      cargo,
      salario,
      estado
    );
    res.json(empleado);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Eliminar (soft delete)
export const remove = async (req, res) => {
  try {
    const empleado = await eliminarEmpleado(req.params.id);
    res.json({ mensaje: 'Empleado desactivado correctamente', empleado });
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
};

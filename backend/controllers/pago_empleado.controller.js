import * as pagoService from '../services/pago_empleado.service.js';

// Obtener todos
export const getAll = async (req, res) => {
  try {
    const data = await pagoService.getAll();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Obtener por ID
export const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await pagoService.getById(id);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Crear
export const create = async (req, res) => {
  try {
    const data = await pagoService.create(req.body);
    res.status(201).json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Actualizar
export const update = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await pagoService.update(id, req.body);
    res.json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Eliminar
export const remove = async (req, res) => {
  try {
    const { id } = req.params;
    await pagoService.remove(id);
    res.json({ message: 'Pago eliminado' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
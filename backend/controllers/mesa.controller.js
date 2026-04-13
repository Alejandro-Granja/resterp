import * as mesaService from '../services/mesa.service.js';

// Obtener todas
export const getAll = async (req, res) => {
  try {
    const data = await mesaService.getAll();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Obtener por ID
export const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await mesaService.getById(id);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Crear
export const create = async (req, res) => {
  try {
    const data = await mesaService.create(req.body);
    res.status(201).json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Actualizar
export const update = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await mesaService.update(id, req.body);
    res.json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Eliminar
export const remove = async (req, res) => {
  try {
    const { id } = req.params;
    await mesaService.remove(id);
    res.json({ message: 'Mesa eliminada' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
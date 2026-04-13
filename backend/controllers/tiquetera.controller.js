import * as tiqueteraService from '../services/tiquetera.service.js';

// Obtener todas
export const getAll = async (req, res) => {
  try {
    const data = await tiqueteraService.getAll();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Obtener por ID
export const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await tiqueteraService.getById(id);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Crear
export const create = async (req, res) => {
  try {
    const data = await tiqueteraService.create(req.body);
    res.status(201).json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Actualizar
export const update = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await tiqueteraService.update(id, req.body);
    res.json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Eliminar
export const remove = async (req, res) => {
  try {
    const { id } = req.params;
    await tiqueteraService.remove(id);
    res.json({ message: 'Tiquetera eliminada' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
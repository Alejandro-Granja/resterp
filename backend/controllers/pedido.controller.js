import * as pedidoService from '../services/pedido.service.js';

// Obtener todos
export const getAll = async (req, res) => {
  try {
    const data = await pedidoService.getAll();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Obtener por ID
export const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await pedidoService.getById(id);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Crear
export const create = async (req, res) => {
  try {
    const data = await pedidoService.create(req.body);
    res.status(201).json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Actualizar estado
export const update = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await pedidoService.update(id, req.body);
    res.json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Eliminar
export const remove = async (req, res) => {
  try {
    const { id } = req.params;
    await pedidoService.remove(id);
    res.json({ message: 'Pedido eliminado' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
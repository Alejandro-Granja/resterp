import * as proveedorService from '../services/proveedor.service.js';

// Obtener todos
export const getAll = async (req, res) => {
  try {
    const data = await proveedorService.getAll();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Obtener por ID
export const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await proveedorService.getById(id);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Crear
export const create = async (req, res) => {
  try {
    const data = await proveedorService.create(req.body);
    res.status(201).json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Actualizar
export const update = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await proveedorService.update(id, req.body);
    res.json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Eliminar
export const remove = async (req, res) => {
  try {
    const { id } = req.params;
    await proveedorService.remove(id);
    res.json({ message: 'Proveedor eliminado' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
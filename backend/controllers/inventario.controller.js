import * as inventarioService from '../services/inventario.service.js';

// Obtener todo
export const getAll = async (req, res) => {
  try {
    const data = await inventarioService.getAll();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Obtener por producto
export const getByProducto = async (req, res) => {
  try {
    const { producto_id } = req.params;
    const data = await inventarioService.getByProducto(producto_id);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Crear
export const create = async (req, res) => {
  try {
    const data = await inventarioService.create(req.body);
    res.status(201).json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Actualizar
export const update = async (req, res) => {
  try {
    const { producto_id } = req.params;
    const data = await inventarioService.update(producto_id, req.body);
    res.json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Eliminar
export const remove = async (req, res) => {
  try {
    const { producto_id } = req.params;
    await inventarioService.remove(producto_id);
    res.json({ message: 'Inventario eliminado' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
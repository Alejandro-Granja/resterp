import * as service from '../services/detalle_venta.service.js';

// Crear
export const crear = async (req, res) => {
  try {
    const data = await service.crearDetalleVenta(req.body);
    res.status(201).json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Listar
export const getAll = async (req, res) => {
  try {
    const data = await service.obtenerDetallesVenta();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Obtener por ID
export const getById = async (req, res) => {
  try {
    const data = await service.obtenerDetalleVentaPorId(req.params.id);

    if (!data) {
      return res.status(404).json({ error: 'No encontrado' });
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Eliminar
export const remove = async (req, res) => {
  try {
    await service.eliminarDetalleVenta(req.params.id);
    res.json({ message: 'Detalle eliminado' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
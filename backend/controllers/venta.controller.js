import * as ventaService from '../services/venta.service.js';

// ✅ Crear
export const create = async (req, res) => {
  try {
    const { cliente_id, usuario_id } = req.body;

    if (!cliente_id || !usuario_id) {
      throw new Error('cliente_id y usuario_id son obligatorios');
    }

    const data = await ventaService.crearVenta(req.body);

    res.status(201).json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// 📋 Listar
export const getAll = async (req, res) => {
  try {
    const data = await ventaService.obtenerVentas();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 🔍 Obtener por ID
export const getById = async (req, res) => {
  try {
    const data = await ventaService.obtenerVentaPorId(req.params.id);

    if (!data) {
      return res.status(404).json({ error: 'Venta no encontrada' });
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ❌ Eliminar
export const remove = async (req, res) => {
  try {
    const data = await ventaService.eliminarVenta(req.params.id);

    res.json({ message: 'Venta eliminada', data });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
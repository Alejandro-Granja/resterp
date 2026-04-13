import * as domicilioService from '../services/domicilio.service.js';

// ✅ Crear
export const create = async (req, res) => {
  try {
    const { venta_id, direccion } = req.body;

    if (!venta_id || !direccion) {
      throw new Error('venta_id y dirección son obligatorios');
    }

    const data = await domicilioService.crearDomicilio(req.body);

    res.status(201).json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// 📋 Listar
export const getAll = async (req, res) => {
  try {
    const data = await domicilioService.obtenerDomicilios();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 🔍 Obtener uno
export const getById = async (req, res) => {
  try {
    const data = await domicilioService.obtenerDomicilioPorId(req.params.id);

    if (!data) {
      return res.status(404).json({ error: 'Domicilio no encontrado' });
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 🔄 Cambiar estado
export const updateEstado = async (req, res) => {
  try {
    const { estado } = req.body;

    if (!estado) {
      throw new Error('El estado es obligatorio');
    }

    const data = await domicilioService.cambiarEstadoDomicilio(
      req.params.id,
      estado
    );

    res.json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// ❌ Eliminar
export const remove = async (req, res) => {
  try {
    const data = await domicilioService.eliminarDomicilio(req.params.id);

    res.json({
      message: 'Domicilio eliminado correctamente',
      data
    });
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
};
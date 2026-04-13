import * as detalleService from '../services/detalle_compra.service.js';

// ✅ Crear
export const crearDetalleCompra = async (req, res) => {
  try {
    const data = await detalleService.crearDetalleCompra(req.body);
    res.status(201).json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Listar
export const obtenerDetalles = async (req, res) => {
  try {
    const data = await detalleService.obtenerDetalles();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Obtener por ID
export const obtenerDetallePorId = async (req, res) => {
  try {
    const data = await detalleService.obtenerDetallePorId(req.params.id);

    if (!data) {
      return res.status(404).json({ message: 'Detalle no encontrado' });
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Eliminar
export const eliminarDetalle = async (req, res) => {
  try {
    await detalleService.eliminarDetalle(req.params.id);
    res.json({ message: 'Detalle eliminado' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
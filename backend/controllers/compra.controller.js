import {
  crearCompra,
  obtenerCompras,
  obtenerCompraPorId,
  actualizarCompra,
  eliminarCompra
} from '../services/compra.service.js';

// Crear
export const create = async (req, res) => {
  try {
    const { proveedor_id, fecha, total } = req.body;

    if (!proveedor_id) {
      throw new Error('El proveedor es obligatorio');
    }
    if (total != null && total < 0) {
      throw new Error('El total no puede ser negativo');
    }

    // usuario_id viene del token
    const usuario_id = req.usuario.id;

    const compra = await crearCompra(proveedor_id, usuario_id, fecha, total);
    res.status(201).json(compra);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Listar
export const getAll = async (req, res) => {
  try {
    const compras = await obtenerCompras();
    res.json(compras);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Obtener una
export const getById = async (req, res) => {
  try {
    const compra = await obtenerCompraPorId(req.params.id);
    res.json(compra);
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
};

// Actualizar
export const update = async (req, res) => {
  try {
    const { proveedor_id, fecha, total } = req.body;

    if (total != null && total < 0) {
      throw new Error('El total no puede ser negativo');
    }

    const usuario_id = req.usuario.id;

    const compra = await actualizarCompra(
      req.params.id,
      proveedor_id,
      usuario_id,
      fecha,
      total
    );
    res.json(compra);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Eliminar
export const remove = async (req, res) => {
  try {
    const compra = await eliminarCompra(req.params.id);
    res.json({ mensaje: 'Compra eliminada correctamente', compra });
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
};
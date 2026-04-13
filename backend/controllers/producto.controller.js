import {
  crearProducto,
  obtenerProductos,
  obtenerProductoPorId,
  actualizarProducto,
  eliminarProducto
} from '../services/producto.service.js';
import pool from '../config/db.js';

// 📦 Crear — también auto-registra en inventario
export const create = async (req, res) => {
  try {
    const { nombre, categoria_id, precio, disponible, stock } = req.body;

    if (!nombre || !categoria_id || precio == null) {
      throw new Error('Nombre, categoría y precio son obligatorios');
    }
    if (precio < 0) throw new Error('El precio no puede ser negativo');
    if (stock != null && stock < 0) throw new Error('El stock no puede ser negativo');

    const producto = await crearProducto(nombre, categoria_id, precio, disponible, stock);

    // Auto-registrar en inventario con stock_minimo=5 por defecto
    try {
      await pool.query(
        `INSERT INTO inventario (producto_id, stock_minimo)
         VALUES ($1, 5)
         ON CONFLICT (producto_id) DO NOTHING`,
        [producto.id_productos]
      );
    } catch (_) {
      // Si falla el inventario, el producto igual se creó
    }

    res.json(producto);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// 📋 Listar
export const getAll = async (req, res) => {
  try {
    const productos = await obtenerProductos();
    res.json(productos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 🔍 Obtener uno
export const getById = async (req, res) => {
  try {
    const producto = await obtenerProductoPorId(req.params.id);
    res.json(producto);
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
};

// ✏️ Actualizar
export const update = async (req, res) => {
  try {
    const { nombre, categoria_id, precio, disponible, stock } = req.body;
    if (precio != null && precio < 0) throw new Error('El precio no puede ser negativo');
    if (stock != null && stock < 0) throw new Error('El stock no puede ser negativo');
    const producto = await actualizarProducto(req.params.id, nombre, categoria_id, precio, disponible, stock);
    res.json(producto);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// ❌ Eliminar
export const remove = async (req, res) => {
  try {
    const producto = await eliminarProducto(req.params.id);
    res.json({ mensaje: 'Producto eliminado correctamente', producto });
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
};

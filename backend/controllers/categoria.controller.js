import {
  crearCategoria,
  obtenerCategorias,
  obtenerCategoriaPorId,
  actualizarCategoria,
  eliminarCategoria
} from '../services/categoria.service.js';

// Crear
export const create = async (req, res) => {
  try {
    const { nombre, descripcion } = req.body;

    if (!nombre) {
      throw new Error('El nombre es obligatorio');
    }

    const categoria = await crearCategoria(nombre, descripcion);
    res.status(201).json(categoria);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Listar
export const getAll = async (req, res) => {
  try {
    const categorias = await obtenerCategorias();
    res.json(categorias);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Obtener una
export const getById = async (req, res) => {
  try {
    const categoria = await obtenerCategoriaPorId(req.params.id);
    res.json(categoria);
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
};

// Actualizar
export const update = async (req, res) => {
  try {
    const { nombre, descripcion } = req.body;

    if (!nombre) {
      throw new Error('El nombre es obligatorio');
    }

    const categoria = await actualizarCategoria(
      req.params.id,
      nombre,
      descripcion
    );
    res.json(categoria);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Eliminar
export const remove = async (req, res) => {
  try {
    const categoria = await eliminarCategoria(req.params.id);
    res.json({ mensaje: 'Categoría eliminada correctamente', categoria });
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
};
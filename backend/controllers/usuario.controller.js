import * as usuarioService from '../services/usuario.service.js';

// Registro
export const register = async (req, res) => {
  try {
    const data = await usuarioService.register(req.body);
    res.status(201).json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Login
export const login = async (req, res) => {
  try {
    const data = await usuarioService.login(req.body);
    res.json(data);
  } catch (error) {
    res.status(401).json({ error: error.message });
  }
};

// Obtener todos
export const getAll = async (req, res) => {
  try {
    const data = await usuarioService.getAll();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Obtener por ID
export const getById = async (req, res) => {
  try {
    const data = await usuarioService.getById(req.params.id);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Actualizar
export const update = async (req, res) => {
  try {
    const data = await usuarioService.update(req.params.id, req.body);
    res.json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Eliminar
export const remove = async (req, res) => {
  try {
    await usuarioService.remove(req.params.id);
    res.json({ message: 'Usuario eliminado' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
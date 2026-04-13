import {
  crearCliente,
  obtenerClientes
} from '../services/cliente.service.js';

// Crear
export const create = async (req, res) => {
  try {
    const { nombre, telefono, direccion } = req.body;

    if (!nombre) {
      throw new Error('El nombre es obligatorio');
    }

    const cliente = await crearCliente(nombre, telefono, direccion);

    res.json(cliente);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Listar
export const getAll = async (req, res) => {
  try {
    const clientes = await obtenerClientes();
    res.json(clientes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
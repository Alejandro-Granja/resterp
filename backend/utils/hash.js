import bcrypt from 'bcrypt';

const SALT_ROUNDS = 10;

// 🔐 Encriptar contraseña
export const hashPassword = async (password) => {
  if (!password) {
    throw new Error('La contraseña es requerida');
  }

  return await bcrypt.hash(password, SALT_ROUNDS);
};

// 🔍 Comparar contraseña
export const comparePassword = async (password, hash) => {
  if (!password || !hash) {
    throw new Error('Datos inválidos para comparar contraseña');
  }

  return await bcrypt.compare(password, hash);
};
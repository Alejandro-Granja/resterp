import jwt from 'jsonwebtoken';

export const generarToken = (usuario) => {
  if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET no está definido');
  return jwt.sign(
    {
      id:     usuario.id_usuarios,
      nombre: usuario.nombre,
      email:  usuario.email,
      rol:    usuario.rol_nombre
    },
    process.env.JWT_SECRET,
    { expiresIn: '8h' }
  );
};

export const verificarToken = (token) => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    throw new Error('Token inválido');
  }
};

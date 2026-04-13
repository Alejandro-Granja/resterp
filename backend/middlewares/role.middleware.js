// Mapeo de rol_id numérico → nombre string (sincronizado con tabla roles)
const ROL_NOMBRES = {
  1: 'admin',
  2: 'cajero',
  3: 'mesero',
  4: 'cocina',
};

export const verificarRol = (rolesPermitidos) => {
  return (req, res, next) => {
    const rolUsuario = req.usuario.rol;

    // Normalizar: si el rol en el JWT es un número, convertirlo a string
    const rolNormalizado =
      typeof rolUsuario === 'number'
        ? ROL_NOMBRES[rolUsuario] || String(rolUsuario)
        : String(rolUsuario).toLowerCase();

    // Normalizar los roles permitidos también (pueden ser números o strings)
    const rolesNormalizados = rolesPermitidos.map((r) =>
      typeof r === 'number'
        ? ROL_NOMBRES[r] || String(r)
        : String(r).toLowerCase()
    );

    if (!rolesNormalizados.includes(rolNormalizado)) {
      return res.status(403).json({ message: 'Acceso denegado' });
    }

    next();
  };
};
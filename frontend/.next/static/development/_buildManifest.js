self.__BUILD_MANIFEST = {
  "__rewrites": {
    "afterFiles": [
      {
        "source": "/api/:path*"
      }
    ],
    "beforeFiles": [],
    "fallback": []
  },
  "sortedPages": [
    "/_app",
    "/_error",
    "/auth/ForgotPassword",
    "/auth/Login",
    "/auth/Register",
    "/categorias/Categorias",
    "/clientes/Clientes",
    "/compras/Compras",
    "/dashboard/Dashboard",
    "/empleados/Empleados",
    "/inventario/Inventario",
    "/mesas/Mesas",
    "/pagos/Pagos",
    "/pedidos/Pedidos",
    "/productos/Productos",
    "/proveedores/Proveedores",
    "/usuarios/CrearUsuario",
    "/usuarios/EditarUsuario",
    "/usuarios/Usuarios",
    "/ventas/Ventas"
  ]
};self.__BUILD_MANIFEST_CB && self.__BUILD_MANIFEST_CB()
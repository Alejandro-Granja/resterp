import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import PrivateRoute from './PrivateRoute';
import DashboardLayout from '../layouts/DashboardLayout';

// Auth (públicas)
import Login          from '../pages/auth/Login';
import Register       from '../pages/auth/Register';
import ForgotPassword from '../pages/auth/ForgotPassword';

// Dashboard
import Dashboard    from '../pages/dashboard/Dashboard';

// Usuarios
import Usuarios     from '../pages/usuarios/Usuarios';
import CrearUsuario from '../pages/usuarios/CrearUsuario';
import EditarUsuario from '../pages/usuarios/EditarUsuario';

// Módulos
import Productos    from '../pages/productos/Productos';
import Categorias   from '../pages/categorias/Categorias';
import Inventario   from '../pages/inventario/Inventario';
import Ventas       from '../pages/ventas/Ventas';
import Pedidos      from '../pages/pedidos/Pedidos';
import Mesas        from '../pages/mesas/Mesas';
import Empleados    from '../pages/empleados/Empleados';
import Clientes     from '../pages/clientes/Clientes';
import Proveedores  from '../pages/proveedores/Proveedores';
import Compras      from '../pages/compras/Compras';
import Pagos        from '../pages/pagos/Pagos';

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ── Rutas PÚBLICAS ─────────────────────────────── */}
        <Route path="/"         element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot"   element={<ForgotPassword />} />

        {/* ── Rutas PROTEGIDAS ───────────────────────────── */}
        <Route element={<PrivateRoute />}>
          <Route element={<DashboardLayout />}>

            <Route path="/dashboard"              element={<Dashboard />} />

            {/* Usuarios */}
            <Route path="/usuarios"               element={<Usuarios />} />
            <Route path="/usuarios/crear"         element={<CrearUsuario />} />
            <Route path="/usuarios/editar/:id"    element={<EditarUsuario />} />

            {/* Productos */}
            <Route path="/productos"  element={<Productos />} />
            <Route path="/categorias" element={<Categorias />} />
            <Route path="/inventario" element={<Inventario />} />

            {/* Operaciones */}
            <Route path="/ventas"   element={<Ventas />} />
            <Route path="/pedidos"  element={<Pedidos />} />
            <Route path="/mesas"    element={<Mesas />} />

            {/* Administración */}
            <Route path="/empleados"   element={<Empleados />} />
            <Route path="/clientes"    element={<Clientes />} />
            <Route path="/proveedores" element={<Proveedores />} />
            <Route path="/compras"     element={<Compras />} />
            <Route path="/pagos"       element={<Pagos />} />

          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

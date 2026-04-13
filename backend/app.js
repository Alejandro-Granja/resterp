import express from 'express';
import cors from 'cors';

import authRoutes from './routes/auth.routes.js';
import productoRoutes from './routes/producto.routes.js';
import clienteRoutes from './routes/cliente.routes.js';
import ventaRoutes from './routes/venta.routes.js';
import empleadoRoutes from './routes/empleado.routes.js';
import categoriaRoutes from './routes/categoria.routes.js';
import detalleCompraRoutes from './routes/detalle_compra.routes.js';
import compraRoutes from './routes/compra.routes.js';
import detalleVentaRoutes from './routes/detalle_venta.routes.js';
import domicilioRoutes from './routes/domicilio.routes.js';
import inventarioRoutes from './routes/inventario.routes.js';
import mesaRoutes from './routes/mesa.routes.js';
import pagoEmpleadoRoutes from './routes/pago_empleado.routes.js';
import pedidoRoutes from './routes/pedido.routes.js';
import proveedorRoutes from './routes/proveedor.routes.js';
import tiqueteraRoutes from './routes/tiquetera.routes.js';
import usuarioRoutes from './routes/usuario.routes.js';


const app = express();

// Middlewares
app.use(cors({
  origin: ['http://localhost:3001', 'http://localhost:3000'],
  credentials: true,
}));
app.use(express.json());

// Rutas
app.use('/api/auth', authRoutes);
app.use('/api/productos', productoRoutes);
app.use('/api/clientes', clienteRoutes);
app.use('/api/ventas', ventaRoutes);
app.use('/api/empleados', empleadoRoutes);
app.use('/api/categorias', categoriaRoutes);
app.use('/api/detalle-compras', detalleCompraRoutes);
app.use('/api/compras', compraRoutes);
app.use('/api/detalle-ventas', detalleVentaRoutes);
app.use('/api/domicilios', domicilioRoutes);
app.use('/api/inventario', inventarioRoutes);
app.use('/api/mesas', mesaRoutes);
app.use('/api/pagos-empleados', pagoEmpleadoRoutes);
app.use('/api/pedidos', pedidoRoutes);
app.use('/api/proveedores', proveedorRoutes);
app.use('/api/tiqueteras', tiqueteraRoutes);
app.use('/api/usuarios', usuarioRoutes);


// Test
app.get('/', (req, res) => {
  res.send('API RESTERP funcionando 🚀');
});

export default app;
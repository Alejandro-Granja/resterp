const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api"

interface ApiResponse<T = unknown> {
  data?: T
  message?: string
  error?: string
}

class ApiClient {
  private token: string | null = null

  constructor() {
    if (typeof window !== "undefined") {
      this.token = localStorage.getItem("token")
    }
  }

  setToken(token: string | null) {
    this.token = token
    if (typeof window !== "undefined") {
      if (token) {
        localStorage.setItem("token", token)
      } else {
        localStorage.removeItem("token")
      }
    }
  }

  getToken() {
    if (typeof window !== "undefined") {
      this.token = localStorage.getItem("token")
    }
    return this.token
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`
    const headers: HeadersInit = {
      "Content-Type": "application/json",
      ...options.headers,
    }

    const token = this.getToken()
    if (token) {
      ;(headers as Record<string, string>)["Authorization"] = `Bearer ${token}`
    }

    const response = await fetch(url, {
      ...options,
      headers,
    })

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: "Error de conexión" }))
      throw new Error(error.message || `Error ${response.status}`)
    }

    return response.json()
  }

  // Auth
  async login(email: string, password: string) {
    const response = await this.request<{ token: string; usuario: User }>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, contrasena: password }),
    })
    this.setToken(response.token)
    return response
  }

  async register(data: RegisterData) {
    return this.request<{ token: string; user: User }>("/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  logout() {
    this.setToken(null)
  }

  // Productos
  async getProductos() {
    return this.request<Producto[]>("/productos")
  }

  async getProducto(id: number) {
    return this.request<Producto>(`/productos/${id}`)
  }

  async createProducto(data: Omit<Producto, "id_productos">) {
    return this.request<Producto>("/productos", {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  async updateProducto(id: number, data: Partial<Producto>) {
    return this.request<Producto>(`/productos/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    })
  }

  async deleteProducto(id: number) {
    return this.request(`/productos/${id}`, { method: "DELETE" })
  }

  // Categorias
  async getCategorias() {
    return this.request<Categoria[]>("/categorias")
  }

  async createCategoria(data: Omit<Categoria, "id_categorias">) {
    return this.request<Categoria>("/categorias", {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  async updateCategoria(id: number, data: Partial<Categoria>) {
    return this.request<Categoria>(`/categorias/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    })
  }

  async deleteCategoria(id: number) {
    return this.request(`/categorias/${id}`, { method: "DELETE" })
  }

  // Ventas
  async getVentas() {
    return this.request<Venta[]>("/ventas")
  }

  async getVenta(id: number) {
    return this.request<Venta>(`/ventas/${id}`)
  }

  async createVenta(data: CreateVentaData) {
    return this.request<Venta>("/ventas", {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  // Pedidos
  async getPedidos() {
    return this.request<Pedido[]>("/pedidos")
  }

  async getPedido(id: number) {
    return this.request<Pedido>(`/pedidos/${id}`)
  }

  async createPedido(data: CreatePedidoData) {
    return this.request<Pedido>("/pedidos", {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  async updatePedidoEstado(id: number, estado: string) {
    return this.request<Pedido>(`/pedidos/${id}`, {
      method: "PUT",
      body: JSON.stringify({ estado }),
    })
  }

  // Mesas
  async getMesas() {
    return this.request<Mesa[]>("/mesas")
  }

  async getMesa(id: number) {
    return this.request<Mesa>(`/mesas/${id}`)
  }

  async createMesa(data: Omit<Mesa, "id_mesa">) {
    return this.request<Mesa>("/mesas", {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  async updateMesa(id: number, data: Partial<Mesa>) {
    return this.request<Mesa>(`/mesas/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    })
  }

  async deleteMesa(id: number) {
    return this.request(`/mesas/${id}`, { method: "DELETE" })
  }

  // Empleados
  async getEmpleados() {
    return this.request<Empleado[]>("/empleados")
  }

  async getEmpleado(id: number) {
    return this.request<Empleado>(`/empleados/${id}`)
  }

  async createEmpleado(data: Omit<Empleado, "id_empleado">) {
    return this.request<Empleado>("/empleados", {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  async updateEmpleado(id: number, data: Partial<Empleado>) {
    return this.request<Empleado>(`/empleados/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    })
  }

  async deleteEmpleado(id: number) {
    return this.request(`/empleados/${id}`, { method: "DELETE" })
  }

  // Clientes
  async getClientes() {
    return this.request<Cliente[]>("/clientes")
  }

  async getCliente(id: number) {
    return this.request<Cliente>(`/clientes/${id}`)
  }

  async createCliente(data: Omit<Cliente, "id_cliente">) {
    return this.request<Cliente>("/clientes", {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  async updateCliente(id: number, data: Partial<Cliente>) {
    return this.request<Cliente>(`/clientes/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    })
  }

  async deleteCliente(id: number) {
    return this.request(`/clientes/${id}`, { method: "DELETE" })
  }

  // Proveedores
  async getProveedores() {
    return this.request<Proveedor[]>("/proveedores")
  }

  async createProveedor(data: Omit<Proveedor, "id_proveedor">) {
    return this.request<Proveedor>("/proveedores", {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  async updateProveedor(id: number, data: Partial<Proveedor>) {
    return this.request<Proveedor>(`/proveedores/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    })
  }

  async deleteProveedor(id: number) {
    return this.request(`/proveedores/${id}`, { method: "DELETE" })
  }

  // Compras
  async getCompras() {
    return this.request<Compra[]>("/compras")
  }

  async createCompra(data: CreateCompraData) {
    return this.request<Compra>("/compras", {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  // Inventario
  async getInventario() {
    return this.request<Inventario[]>("/inventario")
  }

  async updateInventario(id: number, data: Partial<Inventario>) {
    return this.request<Inventario>(`/inventario/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    })
  }

  // Usuarios
  async getUsuarios() {
    return this.request<Usuario[]>("/usuarios")
  }

  async createUsuario(data: Omit<Usuario, "id_usuario">) {
    return this.request<Usuario>("/usuarios", {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  async updateUsuario(id: number, data: Partial<Usuario>) {
    return this.request<Usuario>(`/usuarios/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    })
  }

  async deleteUsuario(id: number) {
    return this.request(`/usuarios/${id}`, { method: "DELETE" })
  }

  // Pagos Empleados
  async getPagosEmpleados() {
    return this.request<PagoEmpleado[]>("/pagos-empleados")
  }

  async createPagoEmpleado(data: Omit<PagoEmpleado, "id_pago">) {
    return this.request<PagoEmpleado>("/pagos-empleados", {
      method: "POST",
      body: JSON.stringify(data),
    })
  }
}

export const api = new ApiClient()

// Types
export interface User {
  id_usuarios: number
  nombre: string
  email: string
  rol: string
}

export interface RegisterData {
  nombre: string
  email: string
  contrasena: string
  rol_id: number
}

export interface Producto {
  id_productos: number
  nombre: string
  precio: number
  categoria_id: number
  stock: number
  disponible: boolean
  creado_en?: string
}

export interface Categoria {
  id_categorias: number
  nombre: string
  descripcion?: string
}

export interface Venta {
  id_ventas: number
  fecha: string
  total: number
  metodo_pago?: string
  tipo_venta?: string
  usuario_id: number
  cliente_id?: number
  mesa_id?: number
  detalles?: DetalleVenta[]
}

export interface DetalleVenta {
  id_detalle_ventas: number
  venta_id: number
  producto_id: number
  cantidad: number
  precio_unitario: number
  subtotal: number
  producto_nombre?: string
}

export interface CreateVentaData {
  cliente_id?: number
  usuario_id: number
}

export interface Pedido {
  id_pedidos: number
  venta_id: number
  mesa_id?: number
  estado: "pendiente" | "preparando" | "listo" | "entregado"
  creado_en: string
  mesa_numero?: number
}

export interface DetallePedido {
  id_detalle_ventas: number
  venta_id: number
  producto_id: number
  cantidad: number
  producto_nombre?: string
}

export interface CreatePedidoData {
  venta_id: number
  mesa_id?: number
  estado?: string
}

export interface Mesa {
  id_mesas: number
  numero: number
  capacidad: number
  estado: "disponible" | "ocupada" | "reservada"
}

export interface Empleado {
  id_empleados: number
  nombre: string
  cargo?: string
  salario?: number
  estado: boolean
  usuario_id?: number
  usuario_nombre?: string
}

export interface Cliente {
  id_clientes: number
  nombre: string
  telefono?: string
  direccion?: string
  tipo_cliente?: string
}

export interface Proveedor {
  id_proveedores: number
  nombre: string
  telefono?: string
  email?: string
  direccion?: string
}

export interface Compra {
  id_compras: number
  fecha: string
  total?: number
  proveedor_id: number
  usuario_id: number
  proveedor_nombre?: string
  detalles?: DetalleCompra[]
}

export interface DetalleCompra {
  id_detalle_compras: number
  compra_id: number
  producto_id?: number
  descripcion?: string
  cantidad: number
  precio_unitario?: number
  subtotal?: number
}

export interface CreateCompraData {
  proveedor_id: number
  fecha?: string
  total?: number
}

export interface Inventario {
  id_inventario: number
  producto_id: number
  stock_minimo: number
  ultima_actualizacion: string
  nombre?: string
  stock?: number
}

export interface Usuario {
  id_usuarios: number
  nombre: string
  email: string
  rol_id: number
  estado: boolean
  creado_en?: string
}

export interface PagoEmpleado {
  id_pagos_empleados: number
  empleado_id: number
  empleado_nombre?: string
  monto?: number
  fecha_pago?: string
  periodo?: string
}

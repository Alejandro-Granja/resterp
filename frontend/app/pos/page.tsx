"use client"

import { useEffect, useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Select } from "@/components/ui/select"
import { api, Producto, Categoria, Mesa, Cliente } from "@/lib/api"
import { formatCurrency, cn } from "@/lib/utils"
import { useAuth } from "@/lib/auth-context"
import { toast } from "sonner"
import {
  Search,
  Plus,
  Minus,
  Trash2,
  ShoppingCart,
  UtensilsCrossed,
  Grid3X3,
  CreditCard,
  Banknote,
  ArrowLeft,
  User,
  Receipt,
  X,
  LayoutDashboard,
} from "lucide-react"

interface CartItem {
  producto: Producto
  cantidad: number
  observaciones?: string
}

type PaymentMethod = "efectivo" | "tarjeta" | "transferencia"

export default function POSPage() {
  const router = useRouter()
  const { user, logout } = useAuth()

  // Data states
  const [productos, setProductos] = useState<Producto[]>([])
  const [categorias, setCategorias] = useState<Categoria[]>([])
  const [mesas, setMesas] = useState<Mesa[]>([])
  const [clientes, setClientes] = useState<Cliente[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // UI states
  const [selectedCategoria, setSelectedCategoria] = useState<number | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [cart, setCart] = useState<CartItem[]>([])
  const [selectedMesa, setSelectedMesa] = useState<Mesa | null>(null)
  const [selectedCliente, setSelectedCliente] = useState<Cliente | null>(null)

  // Dialog states
  const [mesasDialogOpen, setMesasDialogOpen] = useState(false)
  const [clienteDialogOpen, setClienteDialogOpen] = useState(false)
  const [checkoutDialogOpen, setCheckoutDialogOpen] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)

  useEffect(() => {
    loadData()
  }, [])

  async function loadData() {
    try {
      const [productosData, categoriasData, mesasData, clientesData] = await Promise.all([
        api.getProductos(),
        api.getCategorias(),
        api.getMesas(),
        api.getClientes(),
      ])
      setProductos(productosData.filter((p) => p.activo))
      setCategorias(categoriasData)
      setMesas(mesasData)
      setClientes(clientesData)
    } catch (error) {
      toast.error("Error al cargar los datos")
    } finally {
      setIsLoading(false)
    }
  }

  const filteredProductos = productos.filter((p) => {
    const matchesCategoria = selectedCategoria ? p.id_categoria === selectedCategoria : true
    const matchesSearch = p.nombre.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategoria && matchesSearch
  })

  const cartTotal = cart.reduce((sum, item) => sum + item.producto.precio * item.cantidad, 0)
  const cartCount = cart.reduce((sum, item) => sum + item.cantidad, 0)

  const addToCart = useCallback((producto: Producto) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.producto.id_producto === producto.id_producto)
      if (existing) {
        return prev.map((item) =>
          item.producto.id_producto === producto.id_producto
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        )
      }
      return [...prev, { producto, cantidad: 1 }]
    })
  }, [])

  const updateQuantity = useCallback((productoId: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.producto.id_producto === productoId
            ? { ...item, cantidad: Math.max(0, item.cantidad + delta) }
            : item
        )
        .filter((item) => item.cantidad > 0)
    )
  }, [])

  const removeFromCart = useCallback((productoId: number) => {
    setCart((prev) => prev.filter((item) => item.producto.id_producto !== productoId))
  }, [])

  const clearCart = useCallback(() => {
    setCart([])
    setSelectedMesa(null)
    setSelectedCliente(null)
  }, [])

  async function handleCheckout(metodoPago: PaymentMethod) {
    if (cart.length === 0) {
      toast.error("El carrito esta vacio")
      return
    }

    setIsProcessing(true)

    try {
      // Create venta
      await api.createVenta({
        metodo_pago: metodoPago,
        id_mesa: selectedMesa?.id_mesa,
        id_cliente: selectedCliente?.id_cliente,
        detalles: cart.map((item) => ({
          id_producto: item.producto.id_producto,
          cantidad: item.cantidad,
          precio_unitario: item.producto.precio,
        })),
      })

      // If mesa was selected, set it back to available
      if (selectedMesa) {
        await api.updateMesa(selectedMesa.id_mesa, { estado: "disponible" })
      }

      toast.success("Venta registrada exitosamente")
      clearCart()
      setCheckoutDialogOpen(false)
      loadData() // Refresh mesas
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Error al procesar la venta")
    } finally {
      setIsProcessing(false)
    }
  }

  async function handleCreatePedido() {
    if (cart.length === 0) {
      toast.error("El carrito esta vacio")
      return
    }

    setIsProcessing(true)

    try {
      await api.createPedido({
        id_mesa: selectedMesa?.id_mesa,
        detalles: cart.map((item) => ({
          id_producto: item.producto.id_producto,
          cantidad: item.cantidad,
          observaciones: item.observaciones,
        })),
      })

      // If mesa was selected, set it to occupied
      if (selectedMesa && selectedMesa.estado === "disponible") {
        await api.updateMesa(selectedMesa.id_mesa, { estado: "ocupada" })
      }

      toast.success("Pedido enviado a cocina")
      clearCart()
      loadData()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Error al crear el pedido")
    } finally {
      setIsProcessing(false)
    }
  }

  function selectMesa(mesa: Mesa) {
    setSelectedMesa(mesa)
    setMesasDialogOpen(false)
  }

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="h-14 border-b border-border bg-card flex items-center justify-between px-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-primary rounded-lg">
              <UtensilsCrossed className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg">RestERP POS</span>
          </div>
          <Button variant="ghost" size="sm" onClick={() => router.push("/dashboard")}>
            <LayoutDashboard className="h-4 w-4 mr-2" />
            Dashboard
          </Button>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-muted-foreground">
            {user?.nombre} ({user?.rol})
          </span>
          <Button variant="outline" size="sm" onClick={logout}>
            Salir
          </Button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Products Section */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Categories */}
          <div className="p-4 border-b border-border bg-card">
            <div className="flex gap-2 overflow-x-auto pb-2">
              <Button
                variant={selectedCategoria === null ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategoria(null)}
              >
                Todos
              </Button>
              {categorias.map((cat) => (
                <Button
                  key={cat.id_categoria}
                  variant={selectedCategoria === cat.id_categoria ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategoria(cat.id_categoria)}
                >
                  {cat.nombre}
                </Button>
              ))}
            </div>
          </div>

          {/* Search */}
          <div className="p-4 bg-card">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar productos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1 overflow-y-auto p-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {filteredProductos.map((producto) => (
                <Card
                  key={producto.id_producto}
                  className="cursor-pointer hover:border-primary transition-colors"
                  onClick={() => addToCart(producto)}
                >
                  <CardContent className="p-3">
                    <h3 className="font-medium text-sm truncate">{producto.nombre}</h3>
                    <p className="text-primary font-bold mt-1">
                      {formatCurrency(producto.precio)}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Cart Section */}
        <div className="w-96 border-l border-border bg-card flex flex-col">
          {/* Cart Header */}
          <div className="p-4 border-b border-border">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-bold text-lg flex items-center gap-2">
                <ShoppingCart className="h-5 w-5" />
                Orden
              </h2>
              {cart.length > 0 && (
                <Button variant="ghost" size="sm" onClick={clearCart}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
            </div>

            {/* Mesa & Cliente Selection */}
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                className="flex-1"
                onClick={() => setMesasDialogOpen(true)}
              >
                <Grid3X3 className="h-4 w-4 mr-2" />
                {selectedMesa ? `Mesa ${selectedMesa.numero}` : "Mesa"}
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="flex-1"
                onClick={() => setClienteDialogOpen(true)}
              >
                <User className="h-4 w-4 mr-2" />
                {selectedCliente ? selectedCliente.nombre.split(" ")[0] : "Cliente"}
              </Button>
            </div>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-4">
            {cart.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <ShoppingCart className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>Carrito vacio</p>
                <p className="text-sm">Selecciona productos para agregar</p>
              </div>
            ) : (
              <div className="space-y-3">
                {cart.map((item) => (
                  <div
                    key={item.producto.id_producto}
                    className="flex items-center gap-3 p-3 rounded-lg bg-muted/50"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{item.producto.nombre}</p>
                      <p className="text-sm text-muted-foreground">
                        {formatCurrency(item.producto.precio)} c/u
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => updateQuantity(item.producto.id_producto, -1)}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-8 text-center font-medium">{item.cantidad}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => updateQuantity(item.producto.id_producto, 1)}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-destructive"
                      onClick={() => removeFromCart(item.producto.id_producto)}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Cart Footer */}
          <div className="p-4 border-t border-border space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Subtotal ({cartCount} items)</span>
              <span className="font-bold text-lg">{formatCurrency(cartTotal)}</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                className="w-full"
                disabled={cart.length === 0 || isProcessing}
                onClick={handleCreatePedido}
              >
                <Receipt className="h-4 w-4 mr-2" />
                Enviar a Cocina
              </Button>
              <Button
                className="w-full"
                disabled={cart.length === 0 || isProcessing}
                onClick={() => setCheckoutDialogOpen(true)}
              >
                <CreditCard className="h-4 w-4 mr-2" />
                Cobrar
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Mesas Dialog */}
      <Dialog open={mesasDialogOpen} onOpenChange={setMesasDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Seleccionar Mesa</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-4 gap-3 max-h-96 overflow-y-auto">
            {mesas.map((mesa) => (
              <Card
                key={mesa.id_mesa}
                className={cn(
                  "cursor-pointer transition-all hover:scale-105",
                  mesa.estado === "disponible" && "border-success/50 bg-success/10",
                  mesa.estado === "ocupada" && "border-destructive/50 bg-destructive/10",
                  mesa.estado === "reservada" && "border-warning/50 bg-warning/10",
                  selectedMesa?.id_mesa === mesa.id_mesa && "ring-2 ring-primary"
                )}
                onClick={() => selectMesa(mesa)}
              >
                <CardContent className="p-4 text-center">
                  <p className="text-2xl font-bold">{mesa.numero}</p>
                  <p className="text-xs text-muted-foreground">{mesa.capacidad} personas</p>
                  <Badge
                    variant={
                      mesa.estado === "disponible"
                        ? "success"
                        : mesa.estado === "ocupada"
                          ? "destructive"
                          : "warning"
                    }
                    className="mt-2 text-xs"
                  >
                    {mesa.estado}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
          {selectedMesa && (
            <Button variant="outline" onClick={() => setSelectedMesa(null)}>
              Quitar seleccion
            </Button>
          )}
        </DialogContent>
      </Dialog>

      {/* Cliente Dialog */}
      <Dialog open={clienteDialogOpen} onOpenChange={setClienteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Seleccionar Cliente</DialogTitle>
          </DialogHeader>
          <div className="space-y-2 max-h-80 overflow-y-auto">
            {clientes.length === 0 ? (
              <p className="text-center text-muted-foreground py-4">No hay clientes registrados</p>
            ) : (
              clientes.map((cliente) => (
                <div
                  key={cliente.id_cliente}
                  className={cn(
                    "p-3 rounded-lg border cursor-pointer transition-colors hover:bg-muted",
                    selectedCliente?.id_cliente === cliente.id_cliente && "border-primary bg-primary/10"
                  )}
                  onClick={() => {
                    setSelectedCliente(cliente)
                    setClienteDialogOpen(false)
                  }}
                >
                  <p className="font-medium">{cliente.nombre}</p>
                  <p className="text-sm text-muted-foreground">{cliente.telefono || cliente.email || "Sin contacto"}</p>
                </div>
              ))
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSelectedCliente(null)}>
              Consumidor Final
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Checkout Dialog */}
      <Dialog open={checkoutDialogOpen} onOpenChange={setCheckoutDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Finalizar Venta</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-muted">
              <div className="flex justify-between mb-2">
                <span>Items</span>
                <span>{cartCount}</span>
              </div>
              {selectedMesa && (
                <div className="flex justify-between mb-2">
                  <span>Mesa</span>
                  <span>{selectedMesa.numero}</span>
                </div>
              )}
              {selectedCliente && (
                <div className="flex justify-between mb-2">
                  <span>Cliente</span>
                  <span>{selectedCliente.nombre}</span>
                </div>
              )}
              <div className="flex justify-between font-bold text-lg pt-2 border-t">
                <span>Total</span>
                <span className="text-primary">{formatCurrency(cartTotal)}</span>
              </div>
            </div>

            <div className="space-y-2">
              <p className="font-medium text-sm">Metodo de Pago</p>
              <div className="grid grid-cols-3 gap-2">
                <Button
                  variant="outline"
                  className="h-20 flex-col"
                  onClick={() => handleCheckout("efectivo")}
                  disabled={isProcessing}
                >
                  <Banknote className="h-6 w-6 mb-1" />
                  Efectivo
                </Button>
                <Button
                  variant="outline"
                  className="h-20 flex-col"
                  onClick={() => handleCheckout("tarjeta")}
                  disabled={isProcessing}
                >
                  <CreditCard className="h-6 w-6 mb-1" />
                  Tarjeta
                </Button>
                <Button
                  variant="outline"
                  className="h-20 flex-col"
                  onClick={() => handleCheckout("transferencia")}
                  disabled={isProcessing}
                >
                  <ArrowLeft className="h-6 w-6 mb-1 rotate-180" />
                  Transfer
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

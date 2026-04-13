"use client"

import { useEffect, useState } from "react"
import { PageHeader } from "@/components/page-header"
import { StatsCard } from "@/components/stats-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { api, Venta, Pedido, Mesa } from "@/lib/api"
import { formatCurrency, formatDateTime } from "@/lib/utils"
import {
  DollarSign,
  ShoppingCart,
  ClipboardList,
  Grid3X3,
  TrendingUp,
  Users,
  Package,
  AlertTriangle,
} from "lucide-react"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts"

interface DashboardStats {
  ventasHoy: number
  totalVentas: number
  pedidosPendientes: number
  mesasOcupadas: number
  totalMesas: number
  productosActivos: number
  clientesRegistrados: number
  alertasInventario: number
}

const mockChartData = [
  { name: "Lun", ventas: 4000 },
  { name: "Mar", ventas: 3000 },
  { name: "Mie", ventas: 5000 },
  { name: "Jue", ventas: 4500 },
  { name: "Vie", ventas: 6000 },
  { name: "Sab", ventas: 8000 },
  { name: "Dom", ventas: 7500 },
]

const mockCategoriesData = [
  { name: "Bebidas", cantidad: 120 },
  { name: "Platos fuertes", cantidad: 85 },
  { name: "Entradas", cantidad: 45 },
  { name: "Postres", cantidad: 60 },
  { name: "Otros", cantidad: 30 },
]

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats>({
    ventasHoy: 0,
    totalVentas: 0,
    pedidosPendientes: 0,
    mesasOcupadas: 0,
    totalMesas: 0,
    productosActivos: 0,
    clientesRegistrados: 0,
    alertasInventario: 0,
  })
  const [recentSales, setRecentSales] = useState<Venta[]>([])
  const [pendingOrders, setPendingOrders] = useState<Pedido[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadDashboardData()
  }, [])

  async function loadDashboardData() {
    try {
      const [ventas, pedidos, mesas, productos, clientes, inventario] = await Promise.all([
        api.getVentas().catch(() => []),
        api.getPedidos().catch(() => []),
        api.getMesas().catch(() => []),
        api.getProductos().catch(() => []),
        api.getClientes().catch(() => []),
        api.getInventario().catch(() => []),
      ])

      const today = new Date().toDateString()
      const ventasHoy = ventas.filter(
        (v) => v.fecha && new Date(v.fecha).toDateString() === today
      )
      const totalVentasHoy = ventasHoy.reduce((sum, v) => sum + v.total, 0)

      const pedidosPendientes = pedidos.filter(
        (p) => p.estado === "pendiente" || p.estado === "preparando"
      )

      const mesasOcupadas = mesas.filter((m) => m.estado === "ocupada")
      const alertasInventario = inventario.filter(
        (i) => i.cantidad <= i.stock_minimo
      )

      setStats({
        ventasHoy: ventasHoy.length,
        totalVentas: totalVentasHoy,
        pedidosPendientes: pedidosPendientes.length,
        mesasOcupadas: mesasOcupadas.length,
        totalMesas: mesas.length,
        productosActivos: productos.filter((p) => p.disponible).length,
        clientesRegistrados: clientes.length,
        alertasInventario: alertasInventario.length,
      })

      setRecentSales(ventas.slice(0, 5))
      setPendingOrders(pedidosPendientes.slice(0, 5))
    } catch (error) {
      console.error("Error loading dashboard data:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const getStatusBadge = (estado: string) => {
    const variants: Record<string, "default" | "warning" | "success" | "secondary"> = {
      pendiente: "warning",
      preparando: "secondary",
      listo: "success",
      entregado: "default",
    }
    return <Badge variant={variants[estado] || "default"}>{estado}</Badge>
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description="Resumen general del restaurante"
      />

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Ventas de Hoy"
          value={formatCurrency(stats.totalVentas)}
          description={`${stats.ventasHoy} transacciones`}
          icon={DollarSign}
          trend={{ value: 12, isPositive: true }}
        />
        <StatsCard
          title="Pedidos Pendientes"
          value={stats.pedidosPendientes}
          description="Requieren atencion"
          icon={ClipboardList}
        />
        <StatsCard
          title="Mesas Ocupadas"
          value={`${stats.mesasOcupadas}/${stats.totalMesas}`}
          description={`${Math.round((stats.mesasOcupadas / (stats.totalMesas || 1)) * 100)}% ocupacion`}
          icon={Grid3X3}
        />
        <StatsCard
          title="Alertas Inventario"
          value={stats.alertasInventario}
          description="Stock bajo"
          icon={AlertTriangle}
          className={stats.alertasInventario > 0 ? "border-warning" : ""}
        />
      </div>

      {/* Charts Row */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Ventas de la Semana
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockChartData}>
                  <defs>
                    <linearGradient id="colorVentas" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis
                    dataKey="name"
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                  />
                  <YAxis
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                    tickFormatter={(value) => `$${value / 1000}k`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                    formatter={(value: number) => [formatCurrency(value), "Ventas"]}
                  />
                  <Area
                    type="monotone"
                    dataKey="ventas"
                    stroke="hsl(var(--primary))"
                    fillOpacity={1}
                    fill="url(#colorVentas)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5" />
              Ventas por Categoria
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={mockCategoriesData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis type="number" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis
                    dataKey="name"
                    type="category"
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                    width={100}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="cantidad" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tables Row */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5" />
              Ventas Recientes
            </CardTitle>
          </CardHeader>
          <CardContent>
            {recentSales.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">
                No hay ventas registradas
              </p>
            ) : (
              <div className="space-y-4">
                {recentSales.map((venta) => (
                  <div
                    key={venta.id_ventas}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                  >
                    <div>
                      <p className="font-medium">Venta #{venta.id_ventas}</p>
                      <p className="text-sm text-muted-foreground">
                        {formatDateTime(venta.fecha)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{formatCurrency(venta.total)}</p>
                      <p className="text-sm text-muted-foreground">{venta.metodo_pago}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ClipboardList className="h-5 w-5" />
              Pedidos Pendientes
            </CardTitle>
          </CardHeader>
          <CardContent>
            {pendingOrders.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">
                No hay pedidos pendientes
              </p>
            ) : (
              <div className="space-y-4">
                {pendingOrders.map((pedido) => (
                  <div
                    key={pedido.id_pedido}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                  >
                    <div>
                      <p className="font-medium">Pedido #{pedido.id_pedido}</p>
                      <p className="text-sm text-muted-foreground">
                        Mesa {pedido.mesa_id || "N/A"} - {formatDateTime(pedido.creado_en)}
                      </p>
                    </div>
                    {getStatusBadge(pedido.estado)}
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <StatsCard
          title="Productos Activos"
          value={stats.productosActivos}
          description="En el menu"
          icon={Package}
        />
        <StatsCard
          title="Clientes Registrados"
          value={stats.clientesRegistrados}
          description="Total en el sistema"
          icon={Users}
        />
        <StatsCard
          title="Ocupacion Promedio"
          value={`${Math.round((stats.mesasOcupadas / (stats.totalMesas || 1)) * 100)}%`}
          description="Capacidad del restaurante"
          icon={Grid3X3}
        />
      </div>
    </div>
  )
}

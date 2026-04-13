"use client"

import { useEffect, useState } from "react"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { api, Venta } from "@/lib/api"
import { formatCurrency, formatDateTime } from "@/lib/utils"
import { toast } from "sonner"
import { Search, Eye, ShoppingCart, Calendar, DollarSign, TrendingUp } from "lucide-react"
import { StatsCard } from "@/components/stats-card"

export default function VentasPage() {
  const [ventas, setVentas] = useState<Venta[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedVenta, setSelectedVenta] = useState<Venta | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [dateFilter, setDateFilter] = useState("")

  useEffect(() => {
    loadData()
  }, [])

  async function loadData() {
    try {
      const data = await api.getVentas()
      setVentas(data)
    } catch (error) {
      toast.error("Error al cargar las ventas")
    } finally {
      setIsLoading(false)
    }
  }

  const filteredVentas = ventas.filter((v) => {
    const matchesSearch =
      v.id_venta.toString().includes(searchTerm) ||
      v.metodo_pago.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDate = dateFilter
      ? v.fecha && new Date(v.fecha).toLocaleDateString() === new Date(dateFilter).toLocaleDateString()
      : true
    return matchesSearch && matchesDate
  })

  const totalVentas = filteredVentas.reduce((sum, v) => sum + v.total, 0)
  const promedioVenta = filteredVentas.length > 0 ? totalVentas / filteredVentas.length : 0

  const today = new Date().toDateString()
  const ventasHoy = ventas.filter((v) => v.fecha && new Date(v.fecha).toDateString() === today)
  const totalHoy = ventasHoy.reduce((sum, v) => sum + v.total, 0)

  async function viewDetails(venta: Venta) {
    try {
      const details = await api.getVenta(venta.id_ventas)
      setSelectedVenta(details)
      setDialogOpen(true)
    } catch (error) {
      toast.error("Error al cargar los detalles")
    }
  }

  function getPaymentBadge(metodo: string) {
    const variants: Record<string, "default" | "secondary" | "outline"> = {
      efectivo: "default",
      tarjeta: "secondary",
      transferencia: "outline",
    }
    return <Badge variant={variants[metodo.toLowerCase()] || "default"}>{metodo}</Badge>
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
        title="Ventas"
        description="Historial de ventas realizadas"
      />

      <div className="grid gap-4 md:grid-cols-4">
        <StatsCard
          title="Ventas de Hoy"
          value={formatCurrency(totalHoy)}
          description={`${ventasHoy.length} transacciones`}
          icon={DollarSign}
        />
        <StatsCard
          title="Total Filtrado"
          value={formatCurrency(totalVentas)}
          description={`${filteredVentas.length} ventas`}
          icon={ShoppingCart}
        />
        <StatsCard
          title="Promedio por Venta"
          value={formatCurrency(promedioVenta)}
          description="Del periodo filtrado"
          icon={TrendingUp}
        />
        <StatsCard
          title="Transacciones Hoy"
          value={ventasHoy.length}
          description="Total de ventas"
          icon={Calendar}
        />
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <div className="relative flex-1 min-w-[200px] max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por ID o metodo de pago..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <Input
                type="date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="w-auto"
              />
              {dateFilter && (
                <Button variant="ghost" size="sm" onClick={() => setDateFilter("")}>
                  Limpiar
                </Button>
              )}
            </div>
          </div>

          {filteredVentas.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingCart className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No se encontraron ventas</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Fecha</TableHead>
                  <TableHead>Mesa</TableHead>
                  <TableHead>Metodo de Pago</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredVentas.map((venta) => (
                  <TableRow key={venta.id_ventas}>
                    <TableCell className="font-medium">#{venta.id_ventas}</TableCell>
                    <TableCell>{formatDateTime(venta.fecha)}</TableCell>
                    <TableCell>{venta.id_mesa ? `Mesa ${venta.id_mesa}` : "-"}</TableCell>
                    <TableCell>{getPaymentBadge(venta.metodo_pago)}</TableCell>
                    <TableCell className="font-semibold">{formatCurrency(venta.total)}</TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => viewDetails(venta)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Detalle de Venta #{selectedVenta?.id_ventas}</DialogTitle>
          </DialogHeader>
          {selectedVenta && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Fecha</p>
                  <p className="font-medium">{formatDateTime(selectedVenta.fecha)}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Metodo de Pago</p>
                  <p className="font-medium">{selectedVenta.metodo_pago}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Mesa</p>
                  <p className="font-medium">{selectedVenta.id_mesa || "N/A"}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Cliente</p>
                  <p className="font-medium">{selectedVenta.id_cliente || "Consumidor Final"}</p>
                </div>
              </div>

              {selectedVenta.detalles && selectedVenta.detalles.length > 0 && (
                <div>
                  <p className="text-sm font-medium mb-2">Productos</p>
                  <div className="border rounded-md divide-y">
                    {selectedVenta.detalles.map((detalle) => (
                      <div key={detalle.id_detalle} className="p-3 flex justify-between">
                        <div>
                          <p className="font-medium">{detalle.producto_nombre || `Producto #${detalle.id_producto}`}</p>
                          <p className="text-sm text-muted-foreground">
                            {detalle.cantidad} x {formatCurrency(detalle.precio_unitario)}
                          </p>
                        </div>
                        <p className="font-semibold">{formatCurrency(detalle.subtotal)}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex justify-between items-center pt-4 border-t">
                <p className="text-lg font-semibold">Total</p>
                <p className="text-xl font-bold text-primary">{formatCurrency(selectedVenta.total)}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

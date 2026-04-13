"use client"

import { useEffect, useState } from "react"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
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
import { api, Compra } from "@/lib/api"
import { formatCurrency, formatDateTime } from "@/lib/utils"
import { toast } from "sonner"
import { Search, Eye, Wallet, Calendar } from "lucide-react"
import { StatsCard } from "@/components/stats-card"

export default function ComprasPage() {
  const [compras, setCompras] = useState<Compra[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCompra, setSelectedCompra] = useState<Compra | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [dateFilter, setDateFilter] = useState("")

  useEffect(() => {
    loadData()
  }, [])

  async function loadData() {
    try {
      const data = await api.getCompras()
      setCompras(data)
    } catch (error) {
      toast.error("Error al cargar las compras")
    } finally {
      setIsLoading(false)
    }
  }

  const filteredCompras = compras.filter((c) => {
    const matchesSearch =
      c.id_compras.toString().includes(searchTerm) ||
      c.proveedor_nombre?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDate = dateFilter
      ? c.fecha && new Date(c.fecha).toLocaleDateString() === new Date(dateFilter).toLocaleDateString()
      : true
    return matchesSearch && matchesDate
  })

  const totalCompras = filteredCompras.reduce((sum, c) => sum + c.total, 0)

  const today = new Date().toDateString()
  const comprasHoy = compras.filter((c) => c.fecha && new Date(c.fecha).toDateString() === today)
  const totalHoy = comprasHoy.reduce((sum, c) => sum + c.total, 0)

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
        title="Compras"
        description="Historial de compras a proveedores"
      />

      <div className="grid gap-4 md:grid-cols-3">
        <StatsCard
          title="Compras de Hoy"
          value={formatCurrency(totalHoy)}
          description={`${comprasHoy.length} compras`}
          icon={Wallet}
        />
        <StatsCard
          title="Total Filtrado"
          value={formatCurrency(totalCompras)}
          description={`${filteredCompras.length} compras`}
          icon={Wallet}
        />
        <StatsCard
          title="Total Compras"
          value={compras.length}
          description="Registradas"
          icon={Calendar}
        />
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <div className="relative flex-1 min-w-[200px] max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por ID o proveedor..."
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

          {filteredCompras.length === 0 ? (
            <div className="text-center py-12">
              <Wallet className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No se encontraron compras</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Fecha</TableHead>
                  <TableHead>Proveedor</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCompras.map((compra) => (
                  <TableRow key={compra.id_compras}>
                    <TableCell className="font-medium">#{compra.id_compras}</TableCell>
                    <TableCell>{formatDateTime(compra.fecha)}</TableCell>
                    <TableCell>{compra.proveedor_nombre || `Proveedor #${compra.proveedor_id}`}</TableCell>
                    <TableCell className="font-semibold">{formatCurrency(compra.total)}</TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => {
                          setSelectedCompra(compra)
                          setDialogOpen(true)
                        }}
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
            <DialogTitle>Detalle de Compra #{selectedCompra?.id_compras}</DialogTitle>
          </DialogHeader>
          {selectedCompra && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Fecha</p>
                  <p className="font-medium">{formatDateTime(selectedCompra.fecha)}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Proveedor</p>
                  <p className="font-medium">
                    {selectedCompra.proveedor_nombre || `#${selectedCompra.proveedor_id}`}
                  </p>
                </div>
              </div>

              {selectedCompra.detalles && selectedCompra.detalles.length > 0 && (
                <div>
                  <p className="text-sm font-medium mb-2">Productos</p>
                  <div className="border rounded-md divide-y">
                    {selectedCompra.detalles.map((detalle) => (
                      <div key={detalle.id_detalle_compras} className="p-3 flex justify-between">
                        <div>
                          <p className="font-medium">Producto #{detalle.producto_id}</p>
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
                <p className="text-xl font-bold text-primary">{formatCurrency(selectedCompra.total)}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

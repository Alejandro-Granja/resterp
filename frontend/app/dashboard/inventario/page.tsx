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
  DialogFooter,
} from "@/components/ui/dialog"
import { api, Inventario } from "@/lib/api"
import { formatDateTime } from "@/lib/utils"
import { toast } from "sonner"
import { Search, Pencil, Loader2, AlertTriangle, PackageSearch } from "lucide-react"

export default function InventarioPage() {
  const [inventario, setInventario] = useState<Inventario[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<Inventario | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const [showLowStock, setShowLowStock] = useState(false)

  const [formData, setFormData] = useState({
    stock_minimo: "",
  })

  useEffect(() => {
    loadData()
  }, [])

  async function loadData() {
    try {
      const data = await api.getInventario()
      setInventario(data)
    } catch (error) {
      toast.error("Error al cargar el inventario")
    } finally {
      setIsLoading(false)
    }
  }

  const filteredInventario = inventario.filter((item) => {
    const matchesSearch = item.producto_nombre
      ?.toLowerCase()
      .includes(searchTerm.toLowerCase())
    const matchesLowStock = showLowStock ? (item.stock ?? 0) <= item.stock_minimo : true
    return matchesSearch && matchesLowStock
  })

  const lowStockCount = inventario.filter((i) => (i.stock ?? 0) <= i.stock_minimo).length

  function openEditDialog(item: Inventario) {
    setEditingItem(item)
    setFormData({
      stock_minimo: item.stock_minimo.toString(),
    })
    setDialogOpen(true)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!editingItem) return
    setIsSaving(true)

    try {
      await api.updateInventario(editingItem.producto_id, {
        stock_minimo: parseInt(formData.stock_minimo),
      })
      toast.success("Inventario actualizado")
      setDialogOpen(false)
      loadData()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Error al guardar")
    } finally {
      setIsSaving(false)
    }
  }

  function getStockStatus(cantidad: number, stockMinimo: number) {
    if (cantidad <= 0) {
      return <Badge variant="destructive">Sin stock</Badge>
    } else if (cantidad <= stockMinimo) {
      return <Badge variant="warning">Stock bajo</Badge>
    }
    return <Badge variant="success">Normal</Badge>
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
        title="Inventario"
        description="Control de stock de productos"
      />

      {lowStockCount > 0 && (
        <Card className="border-warning bg-warning/10">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <AlertTriangle className="h-5 w-5 text-warning" />
              <div>
                <p className="font-medium text-warning">
                  {lowStockCount} producto(s) con stock bajo
                </p>
                <p className="text-sm text-muted-foreground">
                  Revisa los productos que necesitan reabastecimiento
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="ml-auto"
                onClick={() => setShowLowStock(!showLowStock)}
              >
                {showLowStock ? "Ver todos" : "Ver alertas"}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por producto..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>

          {filteredInventario.length === 0 ? (
            <div className="text-center py-12">
              <PackageSearch className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No se encontraron registros de inventario</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Producto</TableHead>
                  <TableHead>Cantidad</TableHead>
                  <TableHead>Stock Minimo</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead>Ultima Actualizacion</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredInventario.map((item) => (
                  <TableRow key={item.id_inventario}>
                    <TableCell className="font-medium">
                      {item.producto_nombre || `Producto #${item.id_producto}`}
                    </TableCell>
                    <TableCell>
                      <span
                        className={
                          item.stock <= item.stock_minimo
                            ? "text-warning font-semibold"
                            : ""
                        }
                      >
                        {item.stock}
                      </span>
                    </TableCell>
                    <TableCell>{item.stock_minimo}</TableCell>
                    <TableCell>{getStockStatus(item.stock, item.stock_minimo)}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {formatDateTime(item.ultima_actualizacion)}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => openEditDialog(item)}
                      >
                        <Pencil className="h-4 w-4" />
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
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Actualizar Inventario</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Producto: <span className="font-medium text-foreground">{editingItem?.producto_nombre}</span>
            </p>
            <div className="space-y-2">
              <label className="text-sm font-medium">Stock Mínimo de Alerta</label>
              <Input
                type="number"
                min="0"
                value={formData.stock_minimo}
                onChange={(e) => setFormData({ ...formData, stock_minimo: e.target.value })}
                required
              />
              <p className="text-xs" style={{color: 'var(--gold-dark)'}}>
                Se alertará cuando el stock del producto sea igual o menor a este valor.
              </p>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit" disabled={isSaving}>
                {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Guardar
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}

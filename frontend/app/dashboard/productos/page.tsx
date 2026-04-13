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
import { Select } from "@/components/ui/select"
import { api, Producto, Categoria } from "@/lib/api"
import { formatCurrency } from "@/lib/utils"
import { toast } from "sonner"
import { Plus, Search, Pencil, Trash2, Loader2 } from "lucide-react"

export default function ProductosPage() {
  const [productos, setProductos] = useState<Producto[]>([])
  const [categorias, setCategorias] = useState<Categoria[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Producto | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  const [formData, setFormData] = useState({
    nombre: "",
    precio: "",
    id_categoria: "",
    stock: "0",
    activo: true,
  })

  useEffect(() => {
    loadData()
  }, [])

  async function loadData() {
    try {
      const [productosData, categoriasData] = await Promise.all([
        api.getProductos(),
        api.getCategorias(),
      ])
      setProductos(productosData)
      setCategorias(categoriasData)
    } catch (error) {
      toast.error("Error al cargar los datos")
    } finally {
      setIsLoading(false)
    }
  }

  const filteredProducts = productos.filter(
    (p) =>
      p.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.descripcion?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  function openCreateDialog() {
    setEditingProduct(null)
    setFormData({
      nombre: "",
      precio: "",
      id_categoria: categorias[0]?.id_categorias?.toString() || "",
      stock: "0",
      activo: true,
    })
    setDialogOpen(true)
  }

  function openEditDialog(producto: Producto) {
    setEditingProduct(producto)
    setFormData({
      nombre: producto.nombre,
      precio: producto.precio.toString(),
      id_categoria: producto.categoria_id.toString(),
      stock: (producto.stock ?? 0).toString(),
      activo: producto.disponible,
    })
    setDialogOpen(true)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setIsSaving(true)

    try {
      const data = {
        nombre: formData.nombre,
        categoria_id: parseInt(formData.id_categoria),
        precio: parseFloat(formData.precio),
        disponible: formData.activo,
        stock: parseInt(formData.stock) || 0,
      }

      if (editingProduct) {
        await api.updateProducto(editingProduct.id_productos, data)
        toast.success("Producto actualizado")
      } else {
        await api.createProducto(data)
        toast.success("Producto creado")
      }

      setDialogOpen(false)
      loadData()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Error al guardar")
    } finally {
      setIsSaving(false)
    }
  }

  async function handleDelete(id: number) {
    if (!confirm("¿Estas seguro de eliminar este producto?")) return

    try {
      await api.deleteProducto(id)
      toast.success("Producto eliminado")
      loadData()
    } catch (error) {
      toast.error("Error al eliminar el producto")
    }
  }

  function getCategoryName(id: number) {
    return categorias.find((c) => c.id_categorias === id)?.nombre || "Sin categoria"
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
        title="Productos"
        description="Gestiona los productos del menu"
        action={
          <Button onClick={openCreateDialog}>
            <Plus className="mr-2 h-4 w-4" />
            Nuevo Producto
          </Button>
        }
      />

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar productos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nombre</TableHead>
                <TableHead>Descripcion</TableHead>
                <TableHead>Categoria</TableHead>
                <TableHead>Precio</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProducts.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                    No se encontraron productos
                  </TableCell>
                </TableRow>
              ) : (
                filteredProducts.map((producto) => (
                  <TableRow key={producto.id_productos}>
                    <TableCell className="font-medium">{producto.nombre}</TableCell>
                    <TableCell className="text-muted-foreground max-w-xs truncate">
                      {producto.descripcion || "-"}
                    </TableCell>
                    <TableCell>{getCategoryName(producto.categoria_id)}</TableCell>
                    <TableCell>{formatCurrency(producto.precio)}</TableCell>
                    <TableCell>
                      <Badge variant={producto.disponible ? "success" : "secondary"}>
                        {producto.disponible ? "Activo" : "Inactivo"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => openEditDialog(producto)}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(producto.id_productos)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingProduct ? "Editar Producto" : "Nuevo Producto"}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Nombre</label>
              <Input
                value={formData.nombre}
                onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Precio</label>
                <Input
                  type="number"
                  min="0"
                  step="100"
                  value={formData.precio}
                  onChange={(e) => setFormData({ ...formData, precio: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Stock inicial</label>
                <Input
                  type="number"
                  min="0"
                  value={formData.stock}
                  onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Categoria</label>
                <Select
                  value={formData.id_categoria}
                  onChange={(e) => setFormData({ ...formData, id_categoria: e.target.value })}
                  required
                >
                  {categorias.map((cat) => (
                    <option key={cat.id_categorias} value={cat.id_categorias}>
                      {cat.nombre}
                    </option>
                  ))}
                </Select>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="activo"
                checked={formData.activo}
                onChange={(e) => setFormData({ ...formData, activo: e.target.checked })}
                className="rounded border-input"
              />
              <label htmlFor="activo" className="text-sm font-medium">
                Producto activo
              </label>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit" disabled={isSaving}>
                {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {editingProduct ? "Guardar" : "Crear"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}

"use client"

import { useEffect, useState } from "react"
import { PageHeader } from "@/components/page-header"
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
import { api, Mesa } from "@/lib/api"
import { cn } from "@/lib/utils"
import { toast } from "sonner"
import { Plus, Loader2, Grid3X3, Users, Edit2 } from "lucide-react"

type EstadoMesa = "disponible" | "ocupada" | "reservada"

const estadoConfig: Record<EstadoMesa, { label: string; color: string; variant: "success" | "destructive" | "warning" }> = {
  disponible: { label: "Disponible", color: "bg-success/20 border-success", variant: "success" },
  ocupada: { label: "Ocupada", color: "bg-destructive/20 border-destructive", variant: "destructive" },
  reservada: { label: "Reservada", color: "bg-warning/20 border-warning", variant: "warning" },
}

export default function MesasPage() {
  const [mesas, setMesas] = useState<Mesa[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingMesa, setEditingMesa] = useState<Mesa | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  const [formData, setFormData] = useState({
    numero: "",
    capacidad: "",
    estado: "disponible" as EstadoMesa,
  })

  useEffect(() => {
    loadData()
  }, [])

  async function loadData() {
    try {
      const data = await api.getMesas()
      setMesas(data.sort((a, b) => a.numero - b.numero))
    } catch (error) {
      toast.error("Error al cargar las mesas")
    } finally {
      setIsLoading(false)
    }
  }

  function openCreateDialog() {
    setEditingMesa(null)
    const nextNumber = mesas.length > 0 ? Math.max(...mesas.map((m) => m.numero)) + 1 : 1
    setFormData({
      numero: nextNumber.toString(),
      capacidad: "4",
      estado: "disponible",
    })
    setDialogOpen(true)
  }

  function openEditDialog(mesa: Mesa) {
    setEditingMesa(mesa)
    setFormData({
      numero: mesa.numero.toString(),
      capacidad: mesa.capacidad.toString(),
      estado: mesa.estado,
    })
    setDialogOpen(true)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setIsSaving(true)

    try {
      const data = {
        numero: parseInt(formData.numero),
        capacidad: parseInt(formData.capacidad),
        estado: formData.estado,
      }

      if (editingMesa) {
        await api.updateMesa(editingMesa.id_mesas, data)
        toast.success("Mesa actualizada")
      } else {
        await api.createMesa(data)
        toast.success("Mesa creada")
      }

      setDialogOpen(false)
      loadData()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Error al guardar")
    } finally {
      setIsSaving(false)
    }
  }

  async function toggleEstado(mesa: Mesa) {
    const nextEstado: Record<EstadoMesa, EstadoMesa> = {
      disponible: "ocupada",
      ocupada: "disponible",
      reservada: "disponible",
    }
    try {
      await api.updateMesa(mesa.id_mesas, { estado: nextEstado[mesa.estado] })
      toast.success("Estado actualizado")
      loadData()
    } catch (error) {
      toast.error("Error al actualizar")
    }
  }

  async function handleDelete(id: number) {
    if (!confirm("¿Estas seguro de eliminar esta mesa?")) return

    try {
      await api.deleteMesa(id)
      toast.success("Mesa eliminada")
      loadData()
    } catch (error) {
      toast.error("Error al eliminar la mesa")
    }
  }

  const stats = {
    total: mesas.length,
    disponibles: mesas.filter((m) => m.estado === "disponible").length,
    ocupadas: mesas.filter((m) => m.estado === "ocupada").length,
    reservadas: mesas.filter((m) => m.estado === "reservada").length,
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
        title="Mesas"
        description="Gestiona las mesas del restaurante"
        action={
          <Button onClick={openCreateDialog}>
            <Plus className="mr-2 h-4 w-4" />
            Nueva Mesa
          </Button>
        }
      />

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Grid3X3 className="h-4 w-4" />
              Total Mesas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{stats.total}</p>
          </CardContent>
        </Card>
        <Card className="border-success/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-success">Disponibles</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{stats.disponibles}</p>
          </CardContent>
        </Card>
        <Card className="border-destructive/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-destructive">Ocupadas</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{stats.ocupadas}</p>
          </CardContent>
        </Card>
        <Card className="border-warning/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-warning">Reservadas</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{stats.reservadas}</p>
          </CardContent>
        </Card>
      </div>

      {/* Mesas Grid */}
      <Card>
        <CardContent className="p-6">
          {mesas.length === 0 ? (
            <div className="text-center py-12">
              <Grid3X3 className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No hay mesas registradas</p>
              <Button className="mt-4" onClick={openCreateDialog}>
                <Plus className="mr-2 h-4 w-4" />
                Crear primera mesa
              </Button>
            </div>
          ) : (
            <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
              {mesas.map((mesa) => {
                const config = estadoConfig[mesa.estado]
                return (
                  <Card
                    key={mesa.id_mesas}
                    className={cn(
                      "relative cursor-pointer transition-all hover:scale-105",
                      config.color
                    )}
                    onClick={() => toggleEstado(mesa)}
                  >
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute top-1 right-1 h-6 w-6 opacity-0 hover:opacity-100 transition-opacity"
                      onClick={(e) => {
                        e.stopPropagation()
                        openEditDialog(mesa)
                      }}
                    >
                      <Edit2 className="h-3 w-3" />
                    </Button>
                    <CardContent className="p-4 text-center">
                      <p className="text-3xl font-bold mb-1">{mesa.numero}</p>
                      <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground mb-2">
                        <Users className="h-3 w-3" />
                        <span>{mesa.capacidad}</span>
                      </div>
                      <Badge variant={config.variant} className="text-xs">
                        {config.label}
                      </Badge>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>

      <p className="text-sm text-muted-foreground text-center">
        Haz clic en una mesa para cambiar su estado rapidamente
      </p>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingMesa ? "Editar Mesa" : "Nueva Mesa"}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Numero</label>
                <Input
                  type="number"
                  min="1"
                  value={formData.numero}
                  onChange={(e) => setFormData({ ...formData, numero: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Capacidad</label>
                <Input
                  type="number"
                  min="1"
                  max="20"
                  value={formData.capacidad}
                  onChange={(e) => setFormData({ ...formData, capacidad: e.target.value })}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Estado</label>
              <Select
                value={formData.estado}
                onChange={(e) => setFormData({ ...formData, estado: e.target.value as EstadoMesa })}
              >
                <option value="disponible">Disponible</option>
                <option value="ocupada">Ocupada</option>
                <option value="reservada">Reservada</option>
              </Select>
            </div>
            <DialogFooter>
              {editingMesa && (
                <Button
                  type="button"
                  variant="destructive"
                  onClick={() => {
                    handleDelete(editingMesa.id_mesas)
                    setDialogOpen(false)
                  }}
                  className="mr-auto"
                >
                  Eliminar
                </Button>
              )}
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit" disabled={isSaving}>
                {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {editingMesa ? "Guardar" : "Crear"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}

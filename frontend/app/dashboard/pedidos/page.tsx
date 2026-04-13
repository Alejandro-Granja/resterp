"use client"

import { useEffect, useState } from "react"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select } from "@/components/ui/select"
import { api, Pedido } from "@/lib/api"
import { formatDateTime } from "@/lib/utils"
import { toast } from "sonner"
import {
  Search,
  Clock,
  ChefHat,
  CheckCircle,
  XCircle,
  ClipboardList,
  RefreshCw,
} from "lucide-react"

type EstadoPedido = "pendiente" | "preparando" | "listo" | "entregado" | "cancelado"

const estadoConfig: Record<EstadoPedido, { label: string; icon: typeof Clock; variant: "warning" | "secondary" | "success" | "default" | "destructive" }> = {
  pendiente: { label: "Pendiente", icon: Clock, variant: "warning" },
  preparando: { label: "Preparando", icon: ChefHat, variant: "secondary" },
  listo: { label: "Listo", icon: CheckCircle, variant: "success" },
  entregado: { label: "Entregado", icon: CheckCircle, variant: "default" },
  cancelado: { label: "Cancelado", icon: XCircle, variant: "destructive" },
}

export default function PedidosPage() {
  const [pedidos, setPedidos] = useState<Pedido[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterEstado, setFilterEstado] = useState<string>("todos")

  useEffect(() => {
    loadData()
  }, [])

  async function loadData() {
    try {
      const data = await api.getPedidos()
      setPedidos(data)
    } catch (error) {
      toast.error("Error al cargar los pedidos")
    } finally {
      setIsLoading(false)
    }
  }

  async function updateEstado(id: number, nuevoEstado: EstadoPedido) {
    try {
      await api.updatePedidoEstado(id, nuevoEstado)
      toast.success("Estado actualizado")
      loadData()
    } catch (error) {
      toast.error("Error al actualizar el estado")
    }
  }

  const filteredPedidos = pedidos.filter((p) => {
    const matchesSearch =
      p.id_pedido.toString().includes(searchTerm) ||
      p.observaciones?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesEstado = filterEstado === "todos" || p.estado === filterEstado
    return matchesSearch && matchesEstado
  })

  const pedidosByEstado = {
    pendiente: pedidos.filter((p) => p.estado === "pendiente"),
    preparando: pedidos.filter((p) => p.estado === "preparando"),
    listo: pedidos.filter((p) => p.estado === "listo"),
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
        title="Pedidos"
        description="Gestiona los pedidos del restaurante"
        action={
          <Button variant="outline" onClick={loadData}>
            <RefreshCw className="mr-2 h-4 w-4" />
            Actualizar
          </Button>
        }
      />

      {/* Kanban-style status overview */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-warning/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Clock className="h-4 w-4 text-warning" />
              Pendientes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{pedidosByEstado.pendiente.length}</p>
          </CardContent>
        </Card>
        <Card className="border-secondary">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <ChefHat className="h-4 w-4" />
              Preparando
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{pedidosByEstado.preparando.length}</p>
          </CardContent>
        </Card>
        <Card className="border-success/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-success" />
              Listos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{pedidosByEstado.listo.length}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <div className="relative flex-1 min-w-[200px] max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar pedidos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select
              value={filterEstado}
              onChange={(e) => setFilterEstado(e.target.value)}
              className="w-40"
            >
              <option value="todos">Todos</option>
              <option value="pendiente">Pendientes</option>
              <option value="preparando">Preparando</option>
              <option value="listo">Listos</option>
              <option value="entregado">Entregados</option>
              <option value="cancelado">Cancelados</option>
            </Select>
          </div>

          {filteredPedidos.length === 0 ? (
            <div className="text-center py-12">
              <ClipboardList className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No se encontraron pedidos</p>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredPedidos.map((pedido) => {
                const config = estadoConfig[pedido.estado]
                const Icon = config.icon
                return (
                  <Card key={pedido.id_pedidos} className="relative">
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-base">
                          Pedido #{pedido.id_pedidos}
                        </CardTitle>
                        <Badge variant={config.variant}>
                          <Icon className="h-3 w-3 mr-1" />
                          {config.label}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="text-sm">
                          <p className="text-muted-foreground">
                            Mesa: <span className="text-foreground font-medium">{pedido.mesa_id || "N/A"}</span>
                          </p>
                          <p className="text-muted-foreground">
                            Fecha: <span className="text-foreground">{formatDateTime(pedido.creado_en)}</span>
                          </p>
                        </div>

                        {pedido.observaciones && (
                          <p className="text-sm text-muted-foreground bg-muted p-2 rounded">
                            {pedido.observaciones}
                          </p>
                        )}

                        {pedido.detalles && pedido.detalles.length > 0 && (
                          <div className="text-sm">
                            <p className="font-medium mb-1">Items:</p>
                            <ul className="space-y-1">
                              {pedido.detalles.slice(0, 3).map((d) => (
                                <li key={d.id_detalle} className="text-muted-foreground">
                                  {d.cantidad}x {d.producto_nombre || `Producto #${d.producto_id}`}
                                </li>
                              ))}
                              {pedido.detalles.length > 3 && (
                                <li className="text-muted-foreground">
                                  +{pedido.detalles.length - 3} mas...
                                </li>
                              )}
                            </ul>
                          </div>
                        )}

                        {pedido.estado !== "entregado" && pedido.estado !== "cancelado" && (
                          <div className="flex gap-2 pt-2">
                            {pedido.estado === "pendiente" && (
                              <>
                                <Button
                                  size="sm"
                                  variant="secondary"
                                  className="flex-1"
                                  onClick={() => updateEstado(pedido.id_pedidoss, "preparando")}
                                >
                                  <ChefHat className="h-3 w-3 mr-1" />
                                  Preparar
                                </Button>
                                <Button
                                  size="sm"
                                  variant="destructive"
                                  onClick={() => updateEstado(pedido.id_pedidoss, "cancelado")}
                                >
                                  <XCircle className="h-3 w-3" />
                                </Button>
                              </>
                            )}
                            {pedido.estado === "preparando" && (
                              <Button
                                size="sm"
                                variant="default"
                                className="flex-1"
                                onClick={() => updateEstado(pedido.id_pedidoss, "listo")}
                              >
                                <CheckCircle className="h-3 w-3 mr-1" />
                                Marcar Listo
                              </Button>
                            )}
                            {pedido.estado === "listo" && (
                              <Button
                                size="sm"
                                variant="default"
                                className="flex-1"
                                onClick={() => updateEstado(pedido.id_pedidoss, "entregado")}
                              >
                                <CheckCircle className="h-3 w-3 mr-1" />
                                Entregar
                              </Button>
                            )}
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

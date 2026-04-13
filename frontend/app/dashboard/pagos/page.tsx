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
  DialogFooter,
} from "@/components/ui/dialog"
import { Select } from "@/components/ui/select"
import { api, PagoEmpleado, Empleado } from "@/lib/api"
import { formatCurrency, formatDate } from "@/lib/utils"
import { toast } from "sonner"
import { Plus, Search, Loader2, CreditCard, DollarSign, Calendar } from "lucide-react"
import { StatsCard } from "@/components/stats-card"

export default function PagosPage() {
  const [pagos, setPagos] = useState<PagoEmpleado[]>([])
  const [empleados, setEmpleados] = useState<Empleado[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [dialogOpen, setDialogOpen] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  const [formData, setFormData] = useState({
    id_empleado: "",
    monto: "",
    periodo: "",
    fecha: new Date().toISOString().split("T")[0],
  })

  useEffect(() => {
    loadData()
  }, [])

  async function loadData() {
    try {
      const [pagosData, empleadosData] = await Promise.all([
        api.getPagosEmpleados(),
        api.getEmpleados(),
      ])
      setPagos(pagosData)
      setEmpleados(empleadosData.filter((e) => e.estado))
    } catch (error) {
      toast.error("Error al cargar los datos")
    } finally {
      setIsLoading(false)
    }
  }

  const filteredPagos = pagos.filter(
    (p) =>
      p.empleado_nombre?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.concepto.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const totalPagos = filteredPagos.reduce((sum, p) => sum + p.monto, 0)

  const thisMonth = new Date().getMonth()
  const thisYear = new Date().getFullYear()
  const pagosEsteMes = pagos.filter((p) => {
    const fecha = new Date(p.fecha)
    return fecha.getMonth() === thisMonth && fecha.getFullYear() === thisYear
  })
  const totalEsteMes = pagosEsteMes.reduce((sum, p) => sum + p.monto, 0)

  function openCreateDialog() {
    setFormData({
      id_empleado: empleados[0]?.id_empleados.toString() || "",
      monto: "",
      periodo: "Salario mensual",
      fecha: new Date().toISOString().split("T")[0],
    })
    setDialogOpen(true)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setIsSaving(true)

    try {
      await api.createPagoEmpleado({
        empleado_id: parseInt(formData.id_empleado),
        monto: parseFloat(formData.monto),
        periodo: formData.concepto,
        fecha: formData.fecha,
      })
      toast.success("Pago registrado")
      setDialogOpen(false)
      loadData()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Error al guardar")
    } finally {
      setIsSaving(false)
    }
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
        title="Pagos a Empleados"
        description="Historial de pagos y nomina"
        action={
          <Button onClick={openCreateDialog} disabled={empleados.length === 0}>
            <Plus className="mr-2 h-4 w-4" />
            Nuevo Pago
          </Button>
        }
      />

      <div className="grid gap-4 md:grid-cols-3">
        <StatsCard
          title="Total Pagos (Este Mes)"
          value={formatCurrency(totalEsteMes)}
          description={`${pagosEsteMes.length} pagos`}
          icon={DollarSign}
        />
        <StatsCard
          title="Total Filtrado"
          value={formatCurrency(totalPagos)}
          description={`${filteredPagos.length} registros`}
          icon={CreditCard}
        />
        <StatsCard
          title="Empleados Activos"
          value={empleados.length}
          description="En nomina"
          icon={Calendar}
        />
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por empleado o concepto..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>

          {filteredPagos.length === 0 ? (
            <div className="text-center py-12">
              <CreditCard className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No se encontraron pagos</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Empleado</TableHead>
                  <TableHead>Concepto</TableHead>
                  <TableHead>Fecha</TableHead>
                  <TableHead>Monto</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPagos.map((pago) => (
                  <TableRow key={pago.id_pagos_empleados}>
                    <TableCell className="font-medium">#{pago.id_pagos_empleados}</TableCell>
                    <TableCell>{pago.empleado_nombre || `Empleado #${pago.empleado_id}`}</TableCell>
                    <TableCell className="text-muted-foreground">{pago.periodo}</TableCell>
                    <TableCell>{formatDate(pago.fecha_pago)}</TableCell>
                    <TableCell className="font-semibold text-primary">
                      {formatCurrency(pago.monto)}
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
            <DialogTitle>Registrar Pago</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Empleado</label>
              <Select
                value={formData.id_empleado}
                onChange={(e) => setFormData({ ...formData, id_empleado: e.target.value })}
                required
              >
                {empleados.map((emp) => (
                  <option key={emp.id_empleados} value={emp.id_empleados}>
                    {emp.nombre} - {emp.cargo}
                  </option>
                ))}
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Monto</label>
                <Input
                  type="number"
                  min="0"
                  value={formData.monto}
                  onChange={(e) => setFormData({ ...formData, monto: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Fecha</label>
                <Input
                  type="date"
                  value={formData.fecha}
                  onChange={(e) => setFormData({ ...formData, fecha: e.target.value })}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Concepto</label>
              <Input
                value={formData.concepto}
                onChange={(e) => setFormData({ ...formData, periodo: e.target.value })}
                placeholder="Ej: 2025-04, Quincena 1..."
                required
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit" disabled={isSaving}>
                {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Registrar Pago
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}

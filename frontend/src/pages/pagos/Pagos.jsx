import api from '../../api/axios';
import ModulePage from '../../components/ModulePage';

const fmt = (n) => new Intl.NumberFormat('es-CO',{style:'currency',currency:'COP',maximumFractionDigits:0}).format(n||0);

export default function Pagos() {
  return (
    <ModulePage
      title="Pagos a Empleados"
      subtitle="Registro de nómina y pagos"
      endpoint="/pagos-empleados"
      api={api}
      idKey="id_pagos_empleados"
      createLabel="＋ Registrar Pago"
      defaultForm={{ empleado_id:'', monto:'', fecha_pago:'', periodo:'' }}
      columns={[
        { key:'empleado_nombre', label:'Empleado',  render: r => r.empleado_nombre || `ID:${r.empleado_id}` },
        { key:'monto',           label:'Monto',     render: r => <span style={{color:'var(--gold)',fontWeight:600}}>{fmt(r.monto)}</span> },
        { key:'periodo',         label:'Período',   muted:true },
        { key:'fecha_pago',      label:'Fecha pago',muted:true, render: r => r.fecha_pago ? new Date(r.fecha_pago).toLocaleDateString('es-CO') : '—' },
      ]}
      formFields={[
        { name:'empleado_id', label:'Empleado ID', type:'number', required:true },
        { name:'monto',       label:'Monto',       type:'number', placeholder:'0', required:true },
        { name:'periodo',     label:'Período',     placeholder:'Ej: Enero 2024' },
        { name:'fecha_pago',  label:'Fecha pago',  type:'date' },
      ]}
    />
  );
}

import api from '../../api/axios';
import ModulePage from '../../components/ModulePage';

const fmt = (n) => new Intl.NumberFormat('es-CO',{style:'currency',currency:'COP',maximumFractionDigits:0}).format(n||0);

export default function Compras() {
  return (
    <ModulePage
      title="Compras"
      subtitle="Registro de compras a proveedores"
      endpoint="/compras"
      api={api}
      idKey="id_compras"
      createLabel="＋ Nueva Compra"
      defaultForm={{ proveedor_id:'', total:'', fecha:'' }}
      columns={[
        { key:'id_compras',    label:'#',          render: r => `#${r.id_compras}` },
        { key:'proveedor_nombre', label:'Proveedor', render: r => r.proveedor_nombre || `ID:${r.proveedor_id}` },
        { key:'total',         label:'Total',      render: r => <span style={{color:'var(--gold)',fontWeight:600}}>{fmt(r.total)}</span> },
        { key:'fecha',         label:'Fecha',      muted:true, render: r => r.fecha ? new Date(r.fecha).toLocaleDateString('es-CO') : '—' },
      ]}
      formFields={[
        { name:'proveedor_id', label:'Proveedor ID', type:'number', required:true },
        { name:'total',        label:'Total',        type:'number', placeholder:'0' },
        { name:'fecha',        label:'Fecha',        type:'date' },
      ]}
    />
  );
}

import api from '../../api/axios';
import ModulePage from '../../components/ModulePage';

const fmt = (n) => new Intl.NumberFormat('es-CO',{style:'currency',currency:'COP',maximumFractionDigits:0}).format(n||0);

export default function Ventas() {
  return (
    <ModulePage
      title="Ventas"
      subtitle="Historial y registro de ventas"
      endpoint="/ventas"
      api={api}
      idKey="id_ventas"
      createLabel="＋ Nueva Venta"
      defaultForm={{ usuario_id:'', cliente_id:'', mesa_id:'', metodo_pago:'efectivo', tipo_venta:'mesa' }}
      columns={[
        { key:'id_ventas',    label:'#',         render: r => `#${r.id_ventas}` },
        { key:'total',        label:'Total',      render: r => <span style={{color:'var(--gold)',fontWeight:600}}>{fmt(r.total)}</span> },
        { key:'metodo_pago',  label:'Método',     muted:true },
        { key:'tipo_venta',   label:'Tipo',       render: r => <span className="badge badge-info">{r.tipo_venta||'mesa'}</span> },
        { key:'fecha',        label:'Fecha',      muted:true, render: r => r.fecha ? new Date(r.fecha).toLocaleDateString('es-CO') : '—' },
      ]}
      formFields={[
        { name:'usuario_id',  label:'Usuario ID',  type:'number', required:true },
        { name:'cliente_id',  label:'Cliente ID',  type:'number' },
        { name:'mesa_id',     label:'Mesa ID',     type:'number' },
        { name:'metodo_pago', label:'Método pago', options:[
          {value:'efectivo',label:'Efectivo'},
          {value:'tarjeta', label:'Tarjeta'},
          {value:'transferencia',label:'Transferencia'},
        ]},
        { name:'tipo_venta',  label:'Tipo venta',  options:[
          {value:'mesa',     label:'Mesa'},
          {value:'domicilio',label:'Domicilio'},
          {value:'llevar',   label:'Para llevar'},
        ]},
      ]}
    />
  );
}

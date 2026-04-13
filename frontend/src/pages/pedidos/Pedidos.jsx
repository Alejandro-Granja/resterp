import api from '../../api/axios';
import ModulePage from '../../components/ModulePage';

const BADGE_MAP = {
  pendiente:  'badge-warning',
  preparando: 'badge-info',
  listo:      'badge-active',
  entregado:  'badge-inactive',
};

export default function Pedidos() {
  return (
    <ModulePage
      title="Pedidos"
      subtitle="Gestión de pedidos en cocina"
      endpoint="/pedidos"
      api={api}
      idKey="id_pedidos"
      createLabel="＋ Nuevo Pedido"
      defaultForm={{ venta_id:'', mesa_id:'', estado:'pendiente' }}
      columns={[
        { key:'id_pedidos', label:'#',       render: r => `#${r.id_pedidos}` },
        { key:'venta_id',   label:'Venta',   render: r => `#${r.venta_id}`, muted:true },
        { key:'mesa_id',    label:'Mesa',    render: r => r.mesa_id ? `Mesa ${r.mesa_id}` : '—', muted:true },
        { key:'estado',     label:'Estado',  render: r => <span className={`badge ${BADGE_MAP[r.estado]||'badge-warning'}`}>{r.estado}</span> },
        { key:'creado_en',  label:'Hora',    muted:true, render: r => r.creado_en ? new Date(r.creado_en).toLocaleTimeString('es-CO',{hour:'2-digit',minute:'2-digit'}) : '—' },
      ]}
      formFields={[
        { name:'venta_id', label:'Venta ID', type:'number', required:true },
        { name:'mesa_id',  label:'Mesa ID',  type:'number' },
        { name:'estado',   label:'Estado',   options:[
          {value:'pendiente',  label:'Pendiente'},
          {value:'preparando', label:'Preparando'},
          {value:'listo',      label:'Listo'},
          {value:'entregado',  label:'Entregado'},
        ]},
      ]}
    />
  );
}

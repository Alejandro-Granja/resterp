import api from '../../api/axios';
import ModulePage from '../../components/ModulePage';

const fmt = (n) => `$${Number(n || 0).toLocaleString('es-CO')}`;

export default function Productos() {
  return (
    <ModulePage
      title="Productos"
      subtitle="Administra el menú del restaurante"
      endpoint="/productos"
      api={api}
      idKey="id_productos"
      createLabel="＋ Agregar Producto"
      defaultForm={{ nombre:'', precio:'', stock:'', categoria_id:'', disponible: true }}
      columns={[
        { key:'nombre',      label:'Nombre' },
        { key:'precio',      label:'Precio',    render: r => <span style={{color:'var(--gold)',fontWeight:600}}>{fmt(r.precio)}</span> },
        { key:'stock',       label:'Stock',     muted: true },
        { key:'disponible',  label:'Estado',    render: r => <span className={`badge ${r.disponible !== false ? 'badge-active':'badge-inactive'}`}>{r.disponible !== false ? 'Disponible':'No disponible'}</span> },
      ]}
      formFields={[
        { name:'nombre',       label:'Nombre',      placeholder:'Ej: Bandeja paisa', required:true },
        { name:'precio',       label:'Precio',      type:'number', placeholder:'0', required:true },
        { name:'stock',        label:'Stock',       type:'number', placeholder:'0' },
        { name:'categoria_id', label:'Categoría ID',type:'number', placeholder:'1' },
        { name:'disponible',   label:'Disponible',  options:[{value:true,label:'Sí'},{value:false,label:'No'}] },
      ]}
    />
  );
}

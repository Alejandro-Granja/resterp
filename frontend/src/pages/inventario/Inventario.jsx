import api from '../../api/axios';
import ModulePage from '../../components/ModulePage';

export default function Inventario() {
  return (
    <ModulePage
      title="Inventario"
      subtitle="Control de stock y alertas de inventario"
      endpoint="/inventario"
      api={api}
      idKey="id_inventario"
      createLabel="＋ Registrar"
      defaultForm={{ producto_id:'', stock_minimo:'' }}
      columns={[
        { key:'nombre',            label:'Producto' },
        { key:'stock',             label:'Stock actual', render: r => {
          const bajo = Number(r.stock ?? r.cantidad ?? 0) <= Number(r.stock_minimo ?? 0);
          return <span style={{color: bajo ? 'var(--red-light)' : 'var(--green)', fontWeight:600}}>{r.stock ?? r.cantidad ?? '—'}</span>;
        }},
        { key:'stock_minimo',      label:'Stock mínimo', muted:true },
        { key:'ultima_actualizacion', label:'Actualizado', muted:true,
          render: r => r.ultima_actualizacion ? new Date(r.ultima_actualizacion).toLocaleDateString('es-CO') : '—' },
      ]}
      formFields={[
        { name:'producto_id',  label:'Producto ID', type:'number', required:true },
        { name:'stock_minimo', label:'Stock mínimo', type:'number', placeholder:'5' },
      ]}
    />
  );
}

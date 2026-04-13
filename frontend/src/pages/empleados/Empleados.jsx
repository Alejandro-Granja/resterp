import api from '../../api/axios';
import ModulePage from '../../components/ModulePage';

const fmt = (n) => `$${Number(n||0).toLocaleString('es-CO')}`;

export default function Empleados() {
  return (
    <ModulePage
      title="Empleados"
      subtitle="Gestión del personal del restaurante"
      endpoint="/empleados"
      api={api}
      idKey="id_empleados"
      createLabel="＋ Nuevo Empleado"
      defaultForm={{ nombre:'', cargo:'', salario:'', estado:true }}
      columns={[
        { key:'nombre', label:'Nombre' },
        { key:'cargo',  label:'Cargo',   muted:true },
        { key:'salario',label:'Salario', render: r => <span style={{color:'var(--gold)'}}>{fmt(r.salario)}</span> },
        { key:'estado', label:'Estado',  render: r => <span className={`badge ${r.estado ? 'badge-active':'badge-inactive'}`}>{r.estado ? 'Activo':'Inactivo'}</span> },
      ]}
      formFields={[
        { name:'nombre',  label:'Nombre completo', placeholder:'Ej: Carlos Pérez', required:true },
        { name:'cargo',   label:'Cargo',           placeholder:'Ej: Cocinero' },
        { name:'salario', label:'Salario',         type:'number', placeholder:'0' },
        { name:'estado',  label:'Estado',          options:[{value:true,label:'Activo'},{value:false,label:'Inactivo'}] },
      ]}
    />
  );
}

import api from '../../api/axios';
import ModulePage from '../../components/ModulePage';

export default function Proveedores() {
  return (
    <ModulePage
      title="Proveedores"
      subtitle="Gestión de proveedores y contactos"
      endpoint="/proveedores"
      api={api}
      idKey="id_proveedores"
      createLabel="＋ Nuevo Proveedor"
      defaultForm={{ nombre:'', telefono:'', email:'', direccion:'' }}
      columns={[
        { key:'nombre',    label:'Nombre' },
        { key:'telefono',  label:'Teléfono', muted:true },
        { key:'email',     label:'Email',    muted:true },
        { key:'direccion', label:'Dirección',muted:true },
      ]}
      formFields={[
        { name:'nombre',    label:'Nombre',    placeholder:'Ej: Distribuidora XYZ', required:true },
        { name:'telefono',  label:'Teléfono',  placeholder:'3001234567' },
        { name:'email',     label:'Email',     type:'email', placeholder:'proveedor@email.com' },
        { name:'direccion', label:'Dirección', placeholder:'Dirección del proveedor' },
      ]}
    />
  );
}

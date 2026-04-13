import api from '../../api/axios';
import ModulePage from '../../components/ModulePage';

export default function Clientes() {
  return (
    <ModulePage
      title="Clientes"
      subtitle="Base de datos de clientes"
      endpoint="/clientes"
      api={api}
      idKey="id_clientes"
      createLabel="＋ Nuevo Cliente"
      defaultForm={{ nombre:'', telefono:'', direccion:'', tipo_cliente:'regular' }}
      columns={[
        { key:'nombre',       label:'Nombre' },
        { key:'telefono',     label:'Teléfono',  muted:true },
        { key:'direccion',    label:'Dirección', muted:true },
        { key:'tipo_cliente', label:'Tipo',      render: r => <span className="badge badge-info">{r.tipo_cliente||'regular'}</span> },
      ]}
      formFields={[
        { name:'nombre',       label:'Nombre',      placeholder:'Nombre completo', required:true },
        { name:'telefono',     label:'Teléfono',    placeholder:'3001234567' },
        { name:'direccion',    label:'Dirección',   placeholder:'Cra 1 # 2-3' },
        { name:'tipo_cliente', label:'Tipo cliente',options:[
          {value:'regular',  label:'Regular'},
          {value:'frecuente',label:'Frecuente'},
          {value:'vip',      label:'VIP'},
        ]},
      ]}
    />
  );
}

import api from '../../api/axios';
import ModulePage from '../../components/ModulePage';

export default function Categorias() {
  return (
    <ModulePage
      title="Categorías"
      subtitle="Organiza los productos por categoría"
      endpoint="/categorias"
      api={api}
      idKey="id_categorias"
      createLabel="＋ Nueva Categoría"
      defaultForm={{ nombre:'', descripcion:'' }}
      columns={[
        { key:'nombre',      label:'Nombre' },
        { key:'descripcion', label:'Descripción', muted:true },
      ]}
      formFields={[
        { name:'nombre',      label:'Nombre',      placeholder:'Ej: Bebidas', required:true },
        { name:'descripcion', label:'Descripción', placeholder:'Descripción opcional' },
      ]}
    />
  );
}

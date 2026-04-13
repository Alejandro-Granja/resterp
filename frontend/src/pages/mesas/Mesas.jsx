import api from '../../api/axios';
import ModulePage from '../../components/ModulePage';

const BADGE_MAP = {
  disponible: 'badge-active',
  ocupada:    'badge-inactive',
  reservada:  'badge-warning',
};

export default function Mesas() {
  return (
    <ModulePage
      title="Mesas"
      subtitle="Control de disponibilidad de mesas"
      endpoint="/mesas"
      api={api}
      idKey="id_mesas"
      createLabel="＋ Nueva Mesa"
      defaultForm={{ numero:'', capacidad:'', estado:'disponible' }}
      columns={[
        { key:'numero',    label:'N° Mesa' },
        { key:'capacidad', label:'Capacidad', muted:true, render: r => `${r.capacidad} personas` },
        { key:'estado',    label:'Estado',    render: r => <span className={`badge ${BADGE_MAP[r.estado]||'badge-warning'}`}>{r.estado}</span> },
      ]}
      formFields={[
        { name:'numero',    label:'N° Mesa',   type:'number', required:true },
        { name:'capacidad', label:'Capacidad', type:'number', required:true },
        { name:'estado',    label:'Estado',    options:[
          {value:'disponible', label:'Disponible'},
          {value:'ocupada',    label:'Ocupada'},
          {value:'reservada',  label:'Reservada'},
        ]},
      ]}
    />
  );
}

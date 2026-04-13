import { useState, useEffect } from 'react';
import { getUserInitials } from '../store/auth.store';

/**
 * Página de módulo genérica con tabla, búsqueda, paginación y modal de form.
 *
 * Props:
 *  title        string        - Título del módulo
 *  subtitle     string        - Descripción
 *  endpoint     string        - Ruta de la API, ej: '/productos'
 *  api          AxiosInstance
 *  columns      Array<{ key, label, render? }>
 *  formFields   Array<{ name, label, type?, options?, placeholder?, required? }>
 *  idKey        string        - clave del id en los datos, ej: 'id_productos'
 *  defaultForm  Object        - valores iniciales del formulario
 *  createLabel  string        - label del botón crear
 */
export default function ModulePage({
  title, subtitle, endpoint, api,
  columns, formFields, idKey, defaultForm, createLabel = '＋ Agregar',
}) {
  const [items, setItems]       = useState([]);
  const [loading, setLoading]   = useState(true);
  const [busqueda, setBusqueda] = useState('');
  const [pagina, setPagina]     = useState(1);
  const [porPagina]             = useState(8);
  const [modal, setModal]       = useState(null); // null | 'crear' | 'editar'
  const [selected, setSelected] = useState(null);
  const [form, setForm]         = useState(defaultForm);
  const [saving, setSaving]     = useState(false);
  const [alert, setAlert]       = useState(null); // { type, msg }

  useEffect(() => { fetchItems(); }, []);

  async function fetchItems() {
    setLoading(true);
    try {
      const res = await api.get(endpoint);
      setItems(Array.isArray(res.data) ? res.data : []);
    } catch { setItems([]); }
    finally { setLoading(false); }
  }

  function showAlert(type, msg) {
    setAlert({ type, msg });
    setTimeout(() => setAlert(null), 3000);
  }

  function openCrear() {
    setForm(defaultForm);
    setSelected(null);
    setModal('crear');
  }

  function openEditar(item) {
    const f = {};
    formFields.forEach(({ name }) => { f[name] = item[name] ?? ''; });
    setForm(f);
    setSelected(item);
    setModal('editar');
  }

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    try {
      if (modal === 'crear') {
        const res = await api.post(endpoint, form);
        setItems(prev => [res.data, ...prev]);
        showAlert('success', 'Registro creado exitosamente.');
      } else {
        const res = await api.put(`${endpoint}/${selected[idKey]}`, form);
        setItems(prev => prev.map(x => x[idKey] === selected[idKey] ? res.data || { ...x, ...form } : x));
        showAlert('success', 'Registro actualizado.');
      }
      setModal(null);
    } catch (err) {
      showAlert('error', err.response?.data?.error || 'Error al guardar.');
    } finally { setSaving(false); }
  }

  async function handleEliminar(item) {
    if (!confirm(`¿Eliminar este registro?`)) return;
    try {
      await api.delete(`${endpoint}/${item[idKey]}`);
      setItems(prev => prev.filter(x => x[idKey] !== item[idKey]));
      showAlert('success', 'Registro eliminado.');
    } catch { showAlert('error', 'Error al eliminar.'); }
  }

  // Filtro básico sobre los primeros 3 campos de columns
  const filtrados = items.filter(item =>
    columns.slice(0, 3).some(col => {
      const val = String(item[col.key] || '').toLowerCase();
      return val.includes(busqueda.toLowerCase());
    })
  );

  const totalPag = Math.max(1, Math.ceil(filtrados.length / porPagina));
  const visibles = filtrados.slice((pagina - 1) * porPagina, pagina * porPagina);

  return (
    <div className="animate-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">{title}</h1>
          {subtitle && <p className="page-subtitle">{subtitle}</p>}
        </div>
        <button className="btn btn-gold" onClick={openCrear}>{createLabel}</button>
      </div>

      {alert && (
        <div className={`alert alert-${alert.type}`}>
          {alert.type === 'success' ? '✓' : '⚠'} &nbsp;{alert.msg}
        </div>
      )}

      {/* Toolbar */}
      <div className="toolbar">
        <div className="search-wrap">
          <span className="search-icon">🔍</span>
          <input
            className="search-input"
            placeholder={`Buscar en ${title.toLowerCase()}...`}
            value={busqueda}
            onChange={e => { setBusqueda(e.target.value); setPagina(1); }}
          />
        </div>
      </div>

      {/* Tabla */}
      <div className="table-card">
        {loading ? (
          <div className="spinner-wrap"><div className="spinner" /></div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                {columns.map(col => (
                  <th key={col.key}>{col.label} <span className="sort">↕</span></th>
                ))}
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {visibles.length === 0 ? (
                <tr>
                  <td colSpan={columns.length + 1}>
                    <div className="empty-state">
                      <span className="empty-state-icon">📂</span>
                      <p className="empty-state-text">
                        {busqueda ? 'Sin resultados para la búsqueda.' : `No hay ${title.toLowerCase()} registrados.`}
                      </p>
                    </div>
                  </td>
                </tr>
              ) : visibles.map((item, i) => (
                <tr key={item[idKey] || i}>
                  {columns.map(col => (
                    <td key={col.key} className={col.muted ? 'muted' : ''}>
                      {col.render ? col.render(item) : (item[col.key] ?? '—')}
                    </td>
                  ))}
                  <td>
                    <div className="actions">
                      <button className="act-btn act-btn-edit" onClick={() => openEditar(item)}>
                        ✎ Editar
                      </button>
                      <button className="act-btn act-btn-delete" onClick={() => handleEliminar(item)} title="Eliminar">
                        ✕
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <div className="table-footer">
          <span>Registros: {filtrados.length} &nbsp;·&nbsp; Página {pagina} de {totalPag}</span>
          <div className="pagination">
            <button className="pg-btn" onClick={() => setPagina(1)} disabled={pagina === 1}>«</button>
            <button className="pg-btn" onClick={() => setPagina(p => p - 1)} disabled={pagina === 1}>‹</button>
            {Array.from({ length: Math.min(totalPag, 5) }, (_, i) => {
              const n = Math.max(1, Math.min(pagina - 2, totalPag - 4)) + i;
              return n <= totalPag
                ? <button key={n} className={`pg-btn${pagina === n ? ' active' : ''}`} onClick={() => setPagina(n)}>{n}</button>
                : null;
            })}
            <button className="pg-btn" onClick={() => setPagina(p => p + 1)} disabled={pagina === totalPag}>›</button>
            <button className="pg-btn" onClick={() => setPagina(totalPag)} disabled={pagina === totalPag}>»</button>
          </div>
        </div>
      </div>

      {/* Modal crear/editar */}
      {modal && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setModal(null)}>
          <div className="modal">
            <h2 className="modal-title">
              {modal === 'crear' ? `Nuevo registro — ${title}` : `Editar — ${title}`}
            </h2>
            <form onSubmit={handleSave}>
              {formFields.map(({ name, label, type = 'text', options, placeholder, required }) => (
                <div className="form-row" key={name}>
                  <label className="form-label">{label}</label>
                  {options ? (
                    <select className="form-select" name={name} value={form[name]}
                      onChange={e => setForm({ ...form, [name]: e.target.value })}>
                      {options.map(o => (
                        <option key={o.value} value={o.value}>{o.label}</option>
                      ))}
                    </select>
                  ) : (
                    <input
                      className="form-input"
                      type={type}
                      name={name}
                      value={form[name]}
                      placeholder={placeholder || ''}
                      onChange={e => setForm({ ...form, [name]: e.target.value })}
                      required={required}
                    />
                  )}
                </div>
              ))}
              <div className="form-actions">
                <button className="btn btn-gold" type="submit" disabled={saving}>
                  {saving ? 'Guardando...' : modal === 'crear' ? 'Guardar' : 'Guardar Cambios'}
                </button>
                <button className="btn btn-ghost" type="button" onClick={() => setModal(null)}>
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="page-footer">
        © 2024 Desarrollado por Yover, Sergio, Jhonatan y Alejandro
      </div>
    </div>
  );
}

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../api/axios';

/* ── Validaciones ─────────────────────────────────────── */
function validarCampos(form) {
  const errs = {};
  if (!form.nombre.trim())           errs.nombre = 'El nombre completo es requerido';
  else if (form.nombre.trim().length < 3) errs.nombre = 'Mínimo 3 caracteres';

  if (!form.email.trim())            errs.email = 'El email es requerido';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
                                     errs.email = 'Email no válido';

  if (!form.contrasena)              errs.contrasena = 'La contraseña es requerida';
  else if (form.contrasena.length < 6) errs.contrasena = 'Mínimo 6 caracteres';

  if (!form.confirmar)               errs.confirmar = 'Confirma tu contraseña';
  else if (form.confirmar !== form.contrasena) errs.confirmar = 'Las contraseñas no coinciden';

  return errs;
}

function nivelContrasena(pwd) {
  if (!pwd) return 0;
  let score = 0;
  if (pwd.length >= 6)  score++;
  if (pwd.length >= 10) score++;
  if (/[A-Z]/.test(pwd)) score++;
  if (/[0-9]/.test(pwd)) score++;
  if (/[^A-Za-z0-9]/.test(pwd)) score++;
  return Math.min(score, 4);
}

const NIVEL_LABEL = ['', 'Débil', 'Regular', 'Buena', 'Fuerte'];
const NIVEL_COLOR = ['', 'var(--red-light)', 'var(--gold)', 'var(--gold-light)', 'var(--green)'];

/* ── Componentes pequeños ─────────────────────────────── */
function FieldError({ msg }) {
  if (!msg) return null;
  return (
    <span style={{ fontSize: 11.5, color: 'var(--red-light)', marginTop: 4, display: 'block' }}>
      ⚠ {msg}
    </span>
  );
}

function PasswordStrength({ pwd }) {
  const nivel = nivelContrasena(pwd);
  if (!pwd) return null;
  return (
    <div style={{ marginTop: 6 }}>
      <div style={{ display: 'flex', gap: 4, marginBottom: 4 }}>
        {[1, 2, 3, 4].map(i => (
          <div key={i} style={{
            flex: 1, height: 3, borderRadius: 2,
            background: i <= nivel ? NIVEL_COLOR[nivel] : 'var(--border)',
            transition: 'background 0.2s',
          }} />
        ))}
      </div>
      <span style={{ fontSize: 11, color: NIVEL_COLOR[nivel] }}>
        {NIVEL_LABEL[nivel]}
      </span>
    </div>
  );
}

/* ── Componente principal ─────────────────────────────── */
export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nombre: '', email: '', contrasena: '', confirmar: '', rol_id: 2,
  });
  const [touched, setTouched]   = useState({});
  const [loading, setLoading]   = useState(false);
  const [success, setSuccess]   = useState(false);
  const [apiError, setApiError] = useState('');
  const [showPwd, setShowPwd]   = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const errs = validarCampos(form);
  const isValid = Object.keys(errs).length === 0;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setApiError('');
  };

  const handleBlur = (e) => setTouched({ ...touched, [e.target.name]: true });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ nombre: true, email: true, contrasena: true, confirmar: true });
    if (!isValid) return;

    setLoading(true);
    setApiError('');
    try {
      await api.post('/auth/register', {
        nombre:    form.nombre.trim(),
        email:     form.email.trim().toLowerCase(),
        contrasena: form.contrasena,
        rol_id:    Number(form.rol_id),
      });
      setSuccess(true);
      setTimeout(() => navigate('/'), 2500);
    } catch (err) {
      setApiError(err.response?.data?.error || 'Error al registrar. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  if (success) return (
    <div className="login-page">
      <div className="login-card" style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 52, marginBottom: 16 }}>✅</div>
        <div className="login-brand" style={{ fontSize: 22, marginBottom: 8 }}>¡Usuario creado!</div>
        <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginBottom: 20 }}>
          La cuenta fue registrada exitosamente.
        </p>
        <p style={{ color: 'var(--text-muted)', fontSize: 12 }}>
          Redirigiendo al inicio de sesión...
        </p>
      </div>
    </div>
  );

  return (
    <div className="login-page">
      <div className="login-card" style={{ width: 400 }}>

        {/* Header */}
        <div className="login-logo-wrap">
          <div className="login-logo-icon">🍽️</div>
          <div className="login-brand">RESTERP</div>
          <div className="login-tagline">Registrar Usuario</div>
        </div>

        <div className="login-divider" />

        {/* Error global */}
        {apiError && (
          <div className="alert alert-error" style={{ marginBottom: 16 }}>
            ⚠ &nbsp;{apiError}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>

          {/* Nombre */}
          <div style={{ marginBottom: 12 }}>
            <div className={`login-field${touched.nombre && errs.nombre ? ' field-error' : ''}`}
              style={{ marginBottom: 0, borderColor: touched.nombre && errs.nombre ? 'var(--red-border)' : '' }}>
              <span className="login-field-icon">👤</span>
              <input
                name="nombre"
                placeholder="Nombre completo"
                value={form.nombre}
                onChange={handleChange}
                onBlur={handleBlur}
                autoComplete="name"
              />
            </div>
            <FieldError msg={touched.nombre && errs.nombre} />
          </div>

          {/* Email */}
          <div style={{ marginBottom: 12 }}>
            <div className="login-field" style={{ marginBottom: 0, borderColor: touched.email && errs.email ? 'var(--red-border)' : '' }}>
              <span className="login-field-icon">✉️</span>
              <input
                name="email"
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                onBlur={handleBlur}
                autoComplete="email"
              />
            </div>
            <FieldError msg={touched.email && errs.email} />
          </div>

          {/* Contraseña */}
          <div style={{ marginBottom: 12 }}>
            <div className="login-field" style={{ marginBottom: 0, borderColor: touched.contrasena && errs.contrasena ? 'var(--red-border)' : '' }}>
              <span className="login-field-icon">🔒</span>
              <input
                name="contrasena"
                type={showPwd ? 'text' : 'password'}
                placeholder="Contraseña (mín. 6 caracteres)"
                value={form.contrasena}
                onChange={handleChange}
                onBlur={handleBlur}
                autoComplete="new-password"
              />
              <span
                onClick={() => setShowPwd(v => !v)}
                style={{ cursor: 'pointer', color: 'var(--text-muted)', fontSize: 14, userSelect: 'none' }}
                title={showPwd ? 'Ocultar' : 'Mostrar'}
              >
                {showPwd ? '🙈' : '👁️'}
              </span>
            </div>
            <PasswordStrength pwd={form.contrasena} />
            <FieldError msg={touched.contrasena && errs.contrasena} />
          </div>

          {/* Confirmar contraseña */}
          <div style={{ marginBottom: 12 }}>
            <div className="login-field" style={{ marginBottom: 0, borderColor: touched.confirmar && errs.confirmar ? 'var(--red-border)' : '' }}>
              <span className="login-field-icon">🔐</span>
              <input
                name="confirmar"
                type={showConfirm ? 'text' : 'password'}
                placeholder="Confirmar contraseña"
                value={form.confirmar}
                onChange={handleChange}
                onBlur={handleBlur}
                autoComplete="new-password"
              />
              <span
                onClick={() => setShowConfirm(v => !v)}
                style={{ cursor: 'pointer', color: 'var(--text-muted)', fontSize: 14, userSelect: 'none' }}
              >
                {showConfirm ? '🙈' : '👁️'}
              </span>
            </div>
            {form.confirmar && form.confirmar === form.contrasena && (
              <span style={{ fontSize: 11.5, color: 'var(--green)', marginTop: 4, display: 'block' }}>
                ✓ Las contraseñas coinciden
              </span>
            )}
            <FieldError msg={touched.confirmar && errs.confirmar} />
          </div>

          {/* Rol */}
          <div style={{ marginBottom: 16 }}>
            <div className="login-field" style={{ marginBottom: 0 }}>
              <span className="login-field-icon">🎭</span>
              <select
                name="rol_id"
                value={form.rol_id}
                onChange={handleChange}
                style={{
                  flex: 1, background: 'transparent', border: 'none',
                  outline: 'none', color: 'var(--text-primary)',
                  fontFamily: 'var(--font-body)', fontSize: 14,
                  appearance: 'none', cursor: 'pointer',
                }}
              >
                <option value={2}>Cajero</option>
                <option value={1}>Administrador</option>
                <option value={3}>Mesero</option>
              </select>
            </div>
          </div>

          {/* Botón */}
          <button
            className="login-btn"
            type="submit"
            disabled={loading}
            style={{ opacity: !isValid && Object.keys(touched).length > 0 ? 0.6 : 1 }}
          >
            {loading ? 'Registrando...' : 'Crear Cuenta'}
          </button>
        </form>

        {/* Footer */}
        <div style={{ marginTop: 20, textAlign: 'center', fontSize: 13, color: 'var(--text-muted)' }}>
          ¿Ya tienes cuenta?{' '}
          <Link to="/" style={{ color: 'var(--gold)', textDecoration: 'none', fontWeight: 600 }}>
            Iniciar Sesión
          </Link>
        </div>

        <div className="login-footer">
          © 2024 Desarrollado por<br />
          Yover, Sergio, Jhonatan y Alejandro
        </div>
      </div>
    </div>
  );
}

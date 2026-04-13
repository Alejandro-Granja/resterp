import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import { setSession } from '../../store/auth.store';

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm]       = useState({ email: '', contrasena: '' });
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);
  const [showPwd, setShowPwd] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.contrasena) return setError('Completa todos los campos');
    setLoading(true);
    setError('');
    try {
      const res = await api.post('/auth/login', form);
      const payload = JSON.parse(atob(res.data.token.split('.')[1]));
      const user = {
        id:     payload.id    || payload.id_usuarios,
        nombre: payload.nombre || 'Usuario',
        email:  payload.email  || form.email,
        rol:    payload.rol    || 'usuario',
      };
      setSession(res.data.token, user);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err.response?.data?.error || 'Usuario o contraseña incorrectos.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">

        {/* Logo */}
        <div className="login-logo-wrap">
          <div className="login-logo-icon">🍽️</div>
          <div className="login-brand">RESTERP</div>
          <div className="login-tagline">Sistema de Gestión</div>
        </div>

        <div className="login-divider" />

        <p className="login-heading">Inicio de Sesión</p>

        <form onSubmit={handleSubmit}>
          <div className="login-field">
            <span className="login-field-icon">👤</span>
            <input
              name="email"
              placeholder="Email"
              autoComplete="username"
              onChange={handleChange}
              required
            />
          </div>

          <div className="login-field">
            <span className="login-field-icon">🔒</span>
            <input
              name="contrasena"
              type={showPwd ? 'text' : 'password'}
              placeholder="Contraseña"
              autoComplete="current-password"
              onChange={handleChange}
              required
            />
            <span
              onClick={() => setShowPwd(v => !v)}
              style={{ cursor: 'pointer', color: 'var(--text-muted)', fontSize: 14, userSelect: 'none' }}
              title={showPwd ? 'Ocultar' : 'Mostrar'}
            >
              {showPwd ? '🙈' : '👁️'}
            </span>
          </div>

          <button className="login-btn" type="submit" disabled={loading}>
            {loading ? 'Verificando...' : 'Iniciar Sesión'}
          </button>
        </form>

        {error && (
          <p className="login-error">
            <strong>⚠ Error:</strong>&nbsp;{error}
          </p>
        )}

        {/* Links de navegación */}
        <div style={{
          marginTop: 20,
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 12.5,
        }}>
          <Link to="/register" style={{ color: 'var(--gold)', textDecoration: 'none', fontWeight: 600 }}>
            ＋ Crear cuenta
          </Link>
          <Link to="/forgot" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>
            ¿Olvidaste tu contraseña?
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

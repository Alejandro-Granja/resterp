import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';

/* ── Indicador de pasos ─────────────────────────────────── */
function StepBar({ paso }) {
  const pasos = ['Email', 'Código', 'Nueva clave'];
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 0, marginBottom: 24 }}>
      {pasos.map((label, i) => {
        const num    = i + 1;
        const active = num === paso;
        const done   = num < paso;
        return (
          <div key={i} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
              <div style={{
                width: 28, height: 28, borderRadius: '50%',
                background: done ? 'var(--green)' : active ? 'var(--gold)' : 'var(--bg-elevated)',
                border: `1.5px solid ${done ? 'var(--green)' : active ? 'var(--gold)' : 'var(--border)'}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 11, fontWeight: 700,
                color: done || active ? '#0b0900' : 'var(--text-muted)',
                transition: 'all 0.25s',
              }}>
                {done ? '✓' : num}
              </div>
              <span style={{
                fontSize: 10, marginTop: 4,
                color: active ? 'var(--gold)' : done ? 'var(--green)' : 'var(--text-muted)',
                fontWeight: active ? 600 : 400,
              }}>
                {label}
              </span>
            </div>
            {i < pasos.length - 1 && (
              <div style={{
                flex: 2, height: 1.5,
                background: done ? 'var(--green)' : 'var(--border)',
                marginBottom: 18, transition: 'background 0.25s',
              }} />
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ── Temporizador de reenvío ────────────────────────────── */
function useCountdown(seconds) {
  const [left, setLeft] = useState(seconds);
  useEffect(() => {
    if (left <= 0) return;
    const t = setTimeout(() => setLeft(l => l - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);
  return [left, () => setLeft(seconds)];
}

/* ── Componente principal ─────────────────────────────── */
export default function ForgotPassword() {
  const [paso, setPaso]         = useState(1);
  const [email, setEmail]       = useState('');
  const [codigo, setCodigo]     = useState(['', '', '', '', '', '']);
  const [codigoVisible, setCodigoVisible] = useState(''); // código real devuelto por API
  const [nuevaPwd, setNuevaPwd] = useState('');
  const [confirmar, setConfirmar] = useState('');
  const [showPwd, setShowPwd]   = useState(false);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState('');
  const [success, setSuccess]   = useState(false);

  const [timerLeft, resetTimer] = useCountdown(0);
  const inputsRef = useRef([]);

  /* Paso 1 — Solicitar código */
  const handleSolicitarCodigo = async (e) => {
    e.preventDefault();
    if (!email.trim()) return setError('Ingresa tu email');
    setLoading(true); setError('');
    try {
      const res = await api.post('/auth/reset/solicitar', { email: email.trim() });
      // El backend retorna el código en la respuesta (sistema interno sin email)
      if (res.data.codigo) setCodigoVisible(res.data.codigo);
      resetTimer(); // reinicia el contador de reenvío a 60s
      setPaso(2);
    } catch (err) {
      setError(err.response?.data?.error || 'Error al procesar la solicitud');
    } finally { setLoading(false); }
  };

  /* Manejo del input de 6 dígitos */
  const handleDigit = (i, val) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...codigo];
    next[i] = val;
    setCodigo(next);
    if (val && i < 5) inputsRef.current[i + 1]?.focus();
  };

  const handleDigitKeyDown = (i, e) => {
    if (e.key === 'Backspace' && !codigo[i] && i > 0) {
      inputsRef.current[i - 1]?.focus();
    }
  };

  const handleDigitPaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    const next = [...codigo];
    pasted.split('').forEach((c, i) => { next[i] = c; });
    setCodigo(next);
    inputsRef.current[Math.min(pasted.length, 5)]?.focus();
  };

  /* Paso 2 — Verificar código */
  const handleVerificarCodigo = async (e) => {
    e.preventDefault();
    const codigoStr = codigo.join('');
    if (codigoStr.length < 6) return setError('Ingresa el código de 6 dígitos completo');
    setLoading(true); setError('');
    try {
      await api.post('/auth/reset/verificar', { email, codigo: codigoStr });
      setPaso(3);
    } catch (err) {
      setError(err.response?.data?.error || 'Código incorrecto o expirado');
    } finally { setLoading(false); }
  };

  /* Paso 3 — Nueva contraseña */
  const handleResetear = async (e) => {
    e.preventDefault();
    if (nuevaPwd.length < 6) return setError('Mínimo 6 caracteres');
    if (nuevaPwd !== confirmar) return setError('Las contraseñas no coinciden');
    setLoading(true); setError('');
    try {
      await api.post('/auth/reset/nueva', {
        email,
        codigo: codigo.join(''),
        nueva_contrasena: nuevaPwd,
      });
      setSuccess(true);
    } catch (err) {
      setError(err.response?.data?.error || 'Error al cambiar la contraseña');
    } finally { setLoading(false); }
  };

  /* Reenviar código */
  const handleReenviar = async () => {
    if (timerLeft > 0) return;
    setLoading(true); setError('');
    try {
      const res = await api.post('/auth/reset/solicitar', { email });
      if (res.data.codigo) setCodigoVisible(res.data.codigo);
      setCodigo(['', '', '', '', '', '']);
      resetTimer();
      inputsRef.current[0]?.focus();
    } catch (err) {
      setError('Error al reenviar el código');
    } finally { setLoading(false); }
  };

  /* ── Pantalla de éxito ── */
  if (success) return (
    <div className="login-page">
      <div className="login-card" style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 56, marginBottom: 16 }}>🎉</div>
        <div className="login-brand" style={{ fontSize: 20, marginBottom: 8 }}>
          ¡Contraseña actualizada!
        </div>
        <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginBottom: 24 }}>
          Tu contraseña fue cambiada exitosamente.
        </p>
        <Link to="/" className="login-btn" style={{ display: 'block', textDecoration: 'none', textAlign: 'center' }}>
          Iniciar Sesión
        </Link>
        <div className="login-footer" style={{ marginTop: 20 }}>
          © 2024 Desarrollado por<br />Yover, Sergio, Jhonatan y Alejandro
        </div>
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
          <div className="login-tagline">Recuperar Contraseña</div>
        </div>

        <div className="login-divider" />

        {/* Barra de pasos */}
        <StepBar paso={paso} />

        {/* Error */}
        {error && (
          <div className="alert alert-error" style={{ marginBottom: 16 }}>
            ⚠ &nbsp;{error}
          </div>
        )}

        {/* ── PASO 1: Email ── */}
        {paso === 1 && (
          <form onSubmit={handleSolicitarCodigo}>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 18, lineHeight: 1.5 }}>
              Ingresa el email de tu cuenta y te generaremos un código de recuperación.
            </p>

            <div className="login-field" style={{ marginBottom: 16 }}>
              <span className="login-field-icon">✉️</span>
              <input
                type="email"
                placeholder="tu@email.com"
                value={email}
                onChange={e => { setEmail(e.target.value); setError(''); }}
                autoFocus
                required
              />
            </div>

            <button className="login-btn" type="submit" disabled={loading}>
              {loading ? 'Procesando...' : 'Enviar Código →'}
            </button>

            <div style={{ marginTop: 20, textAlign: 'center', fontSize: 13, color: 'var(--text-muted)' }}>
              <Link to="/" style={{ color: 'var(--gold)', textDecoration: 'none' }}>
                ← Volver al inicio de sesión
              </Link>
            </div>
          </form>
        )}

        {/* ── PASO 2: Código ── */}
        {paso === 2 && (
          <form onSubmit={handleVerificarCodigo}>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 6, lineHeight: 1.5 }}>
              Se generó un código para <strong style={{ color: 'var(--text-primary)' }}>{email}</strong>.
            </p>

            {/* Mostrar código (sistema interno sin email) */}
            {codigoVisible && (
              <div style={{
                background: 'var(--gold-dim)',
                border: '1px solid var(--gold-border)',
                borderRadius: 'var(--radius)',
                padding: '12px 16px',
                marginBottom: 18,
                textAlign: 'center',
              }}>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4, letterSpacing: '0.08em' }}>
                  TU CÓDIGO DE RECUPERACIÓN
                </div>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 28,
                  fontWeight: 700,
                  letterSpacing: '0.3em',
                  color: 'var(--gold)',
                }}>
                  {codigoVisible}
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>
                  Válido por 15 minutos
                </div>
              </div>
            )}

            {/* Input de 6 dígitos */}
            <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 12, textAlign: 'center' }}>
              Ingresa el código de 6 dígitos
            </p>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 20 }}
              onPaste={handleDigitPaste}>
              {codigo.map((digit, i) => (
                <input
                  key={i}
                  ref={el => inputsRef.current[i] = el}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={e => handleDigit(i, e.target.value)}
                  onKeyDown={e => handleDigitKeyDown(i, e)}
                  style={{
                    width: 44, height: 52,
                    textAlign: 'center',
                    fontSize: 22, fontWeight: 700,
                    fontFamily: 'var(--font-display)',
                    background: 'var(--bg-input)',
                    border: `1.5px solid ${digit ? 'var(--gold-border)' : 'var(--border)'}`,
                    borderRadius: 'var(--radius)',
                    color: 'var(--text-primary)',
                    outline: 'none',
                    transition: 'border-color 0.15s',
                    caretColor: 'var(--gold)',
                  }}
                  onFocus={e => e.target.style.borderColor = 'var(--gold)'}
                  onBlur={e => e.target.style.borderColor = digit ? 'var(--gold-border)' : 'var(--border)'}
                />
              ))}
            </div>

            <button className="login-btn" type="submit"
              disabled={loading || codigo.join('').length < 6}>
              {loading ? 'Verificando...' : 'Verificar Código →'}
            </button>

            {/* Reenviar */}
            <div style={{ textAlign: 'center', marginTop: 14, fontSize: 12, color: 'var(--text-muted)' }}>
              ¿No recibiste el código?{' '}
              <span
                onClick={handleReenviar}
                style={{
                  color: timerLeft > 0 ? 'var(--text-muted)' : 'var(--gold)',
                  cursor: timerLeft > 0 ? 'not-allowed' : 'pointer',
                  fontWeight: 600,
                }}
              >
                {timerLeft > 0 ? `Reenviar en ${timerLeft}s` : 'Reenviar código'}
              </span>
            </div>

            <div style={{ textAlign: 'center', marginTop: 10, fontSize: 12 }}>
              <span
                style={{ color: 'var(--text-muted)', cursor: 'pointer' }}
                onClick={() => { setPaso(1); setError(''); setCodigo(['','','','','','']); }}
              >
                ← Cambiar email
              </span>
            </div>
          </form>
        )}

        {/* ── PASO 3: Nueva contraseña ── */}
        {paso === 3 && (
          <form onSubmit={handleResetear}>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 18, lineHeight: 1.5 }}>
              Crea una nueva contraseña segura para tu cuenta.
            </p>

            <div className="login-field" style={{ marginBottom: 12 }}>
              <span className="login-field-icon">🔒</span>
              <input
                type={showPwd ? 'text' : 'password'}
                placeholder="Nueva contraseña (mín. 6 caracteres)"
                value={nuevaPwd}
                onChange={e => { setNuevaPwd(e.target.value); setError(''); }}
                autoFocus
                required
              />
              <span
                onClick={() => setShowPwd(v => !v)}
                style={{ cursor: 'pointer', color: 'var(--text-muted)', fontSize: 14, userSelect: 'none' }}
              >
                {showPwd ? '🙈' : '👁️'}
              </span>
            </div>

            {/* Fortaleza */}
            {nuevaPwd && (() => {
              let score = 0;
              if (nuevaPwd.length >= 6)  score++;
              if (nuevaPwd.length >= 10) score++;
              if (/[A-Z]/.test(nuevaPwd)) score++;
              if (/[0-9]/.test(nuevaPwd)) score++;
              if (/[^A-Za-z0-9]/.test(nuevaPwd)) score++;
              const nivel = Math.min(score, 4);
              const cols  = ['', 'var(--red-light)', 'var(--gold)', 'var(--gold-light)', 'var(--green)'];
              const labs  = ['', 'Débil', 'Regular', 'Buena', 'Fuerte'];
              return (
                <div style={{ marginBottom: 12 }}>
                  <div style={{ display: 'flex', gap: 4, marginBottom: 3 }}>
                    {[1,2,3,4].map(i => (
                      <div key={i} style={{ flex:1, height:3, borderRadius:2, transition:'background 0.2s',
                        background: i <= nivel ? cols[nivel] : 'var(--border)' }} />
                    ))}
                  </div>
                  <span style={{ fontSize:11, color: cols[nivel] }}>{labs[nivel]}</span>
                </div>
              );
            })()}

            <div className="login-field" style={{ marginBottom: 16 }}>
              <span className="login-field-icon">🔐</span>
              <input
                type={showPwd ? 'text' : 'password'}
                placeholder="Confirmar contraseña"
                value={confirmar}
                onChange={e => { setConfirmar(e.target.value); setError(''); }}
                required
              />
            </div>

            {confirmar && confirmar === nuevaPwd && (
              <div style={{ fontSize:11.5, color:'var(--green)', marginBottom:12, marginTop:-8 }}>
                ✓ Las contraseñas coinciden
              </div>
            )}

            <button className="login-btn" type="submit"
              disabled={loading || nuevaPwd.length < 6 || nuevaPwd !== confirmar}>
              {loading ? 'Guardando...' : '✓ Cambiar Contraseña'}
            </button>
          </form>
        )}

        <div className="login-footer" style={{ marginTop: 24 }}>
          © 2024 Desarrollado por<br />Yover, Sergio, Jhonatan y Alejandro
        </div>
      </div>
    </div>
  );
}

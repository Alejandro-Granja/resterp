import { Link } from 'react-router-dom';

export default function Sidebar() {
  return (
    <div style={styles.sidebar}>
      <h2 style={{ color: '#d4af37' }}>RESTERP</h2>

      <nav>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/usuarios">Usuarios</Link>
        <Link to="/productos">Productos</Link>
        <Link to="/ventas">Ventas</Link>
      </nav>

      <button
        className="btn-danger"
        onClick={() => {
          localStorage.removeItem('token');
          window.location.href = '/';
        }}
      >
        Cerrar Sesión
      </button>
    </div>
  );
}

const styles = {
  sidebar: {
    width: '220px',
    height: '100vh',
    background: '#1a1a1a',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  }
};
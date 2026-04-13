export default function Navbar() {
  return (
    <div style={styles.navbar}>
      <span>Dashboard</span>
      <span>Usuario</span>
    </div>
  );
}

const styles = {
  navbar: {
    height: '60px',
    background: '#222',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 20px'
  }
};
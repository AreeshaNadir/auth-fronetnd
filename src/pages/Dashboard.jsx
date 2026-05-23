import { useNavigate } from 'react-router-dom'

export default function Dashboard() {
  const navigate = useNavigate()

  const user = JSON.parse(localStorage.getItem('user'))

  const logout = () => {
    localStorage.clear()
    navigate('/login')
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>
          Welcome {user?.name}
        </h1>

        <p style={styles.email}>
          {user?.email}
        </p>

        <button style={styles.button} onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  )
}

const styles = {
  container: {
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: '#0f172a',
  },

  card: {
    width: '400px',
    background: '#1e293b',
    padding: '30px',
    borderRadius: '10px',
    textAlign: 'center',
  },

  title: {
    color: '#fff',
    marginBottom: '10px',
  },

  email: {
    color: '#cbd5e1',
    marginBottom: '20px',
  },

  button: {
    padding: '12px 20px',
    background: '#dc2626',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
  },
}
import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"

function UserDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  const getUser = async () => {
    setLoading(true)
    try {
      const response = await fetch(`https://fakestoreapi.com/users/${id}`)
      
      if (!response.ok) {
        throw new Error('Usuario no encontrado')
      }
      
      const data = await response.json()
      console.log("Usuario encontrado:", data)
      setUser(data)
    } catch (error) {
      console.error("Error:", error)
      alert("No se pudo cargar el usuario")
      navigate("/users")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (id) {
      getUser()
    }
  }, [id])

  if (loading) {
    return (
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <p>Cargando usuario...</p>
      </div>
    )
  }

  if (!user) {
    return (
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <p>Usuario no encontrado</p>
        <button onClick={() => navigate("/users")}>
          Volver a la lista
        </button>
      </div>
    )
  }

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', padding: '20px' }}>
      <h2 style={{ color: '#333', marginBottom: '30px' }}>Detalle del Usuario</h2>
      
      <div style={{ 
        background: 'white', 
        padding: '30px', 
        borderRadius: '10px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <div style={{ marginBottom: '20px' }}>
          <strong style={{ color: '#666', display: 'block', marginBottom: '5px' }}>ID:</strong>
          <p style={{ margin: 0, fontSize: '1.1rem' }}>{user.id}</p>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <strong style={{ color: '#666', display: 'block', marginBottom: '5px' }}>Username:</strong>
          <p style={{ margin: 0, fontSize: '1.1rem' }}>{user.username}</p>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <strong style={{ color: '#666', display: 'block', marginBottom: '5px' }}>Email:</strong>
          <p style={{ margin: 0, fontSize: '1.1rem' }}>{user.email}</p>
        </div>

        {user.name && (
          <div style={{ marginBottom: '20px' }}>
            <strong style={{ color: '#666', display: 'block', marginBottom: '5px' }}>Nombre completo:</strong>
            <p style={{ margin: 0, fontSize: '1.1rem' }}>
              {user.name.firstname} {user.name.lastname}
            </p>
          </div>
        )}

        {user.phone && (
          <div style={{ marginBottom: '20px' }}>
            <strong style={{ color: '#666', display: 'block', marginBottom: '5px' }}>Teléfono:</strong>
            <p style={{ margin: 0, fontSize: '1.1rem' }}>{user.phone}</p>
          </div>
        )}

        <button 
          onClick={() => navigate("/users")}
          style={{
            background: '#4158D0',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '5px',
            cursor: 'pointer',
            fontSize: '1rem',
            marginTop: '20px'
          }}
        >
          Volver a la lista
        </button>
      </div>
    </div>
  )
}

export default UserDetail
import { useEffect, useState } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import "./UserList.css"

function UserList() {
  const [users, setUsers] = useState([])
  const [message, setMessage] = useState("")
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    if (location.state?.message) {
      setMessage(location.state.message)
      window.history.replaceState({}, document.title)
      
      const timer = setTimeout(() => {
        setMessage("")
      }, 2000)

      return () => clearTimeout(timer)
    }
  }, [location])

  const getUsers = async () => {
    const response = await fetch("https://fakestoreapi.com/users")
    const data = await response.json()
    setUsers(data)
  }

  useEffect(() => {
    getUsers()
  }, [])

  const deleteUser = async (id) => {
    await fetch(`https://fakestoreapi.com/users/${id}`, {
      method: "DELETE"
    })
    alert("Usuario eliminado")
    getUsers()
  }

  return (
    <div className="users-container">
      {message && (
        <div style={{ 
          textAlign: 'center', 
          marginBottom: '10px',
          color: '#333'
        }}>
          {message}
        </div>
      )}

      <div className="users-header">
        <h2>Lista de Usuarios</h2>
        <button onClick={() => navigate("/createUser")}>
          Crear Usuario
        </button>
      </div>

      <table className="user-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Username</th>
            <th>Email</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.username}</td>
              <td>{user.email}</td>
              <td>
                <button onClick={() => navigate(`/userDetail/${user.id}`)}>
                  Ver
                </button>
                <button onClick={() => deleteUser(user.id)}>
                  Borrar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default UserList
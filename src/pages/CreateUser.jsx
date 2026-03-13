import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreateUser() {
  const navigate = useNavigate()
  const [newUser, setNewUser] = useState({
    username: '',
    email: '',
    password: '',
    id: ''
  })

  const handleCreateUser = async () => {
    if (!newUser.username || !newUser.email || !newUser.password || !newUser.id) {
      alert('Todos los campos son requeridos')
      return
    }

    const regexEmail = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    if (!regexEmail.test(newUser.email)) {
      alert('El email no es válido')
      return
    }

    if (newUser.password.length < 4 || 
        !/[a-zA-Z]/.test(newUser.password) || 
        !/[0-9]/.test(newUser.password)) {
      alert('La contraseña debe tener al menos 4 caracteres, una letra y un número')
      return
    }

    try {
      const response = await fetch('https://fakestoreapi.com/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(newUser)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error('Error al crear usuario')
      }

      console.log("Usuario creado:", data)

      navigate('/users', { 
        state: { message: '¡Usuario creado exitosamente!' } 
      })

    } catch (error) {
      console.error("Error:", error)
      alert('Error al crear el usuario')
    }
  }

  return (
    <>
      <h2>Crear Usuario</h2>
      <div style={{ maxWidth: '400px', margin: '20px auto' }}>
        <div style={{ marginBottom: '15px' }}>
          <label>Username:</label>
          <input
            type="text"
            value={newUser.username}
            onChange={(e) => setNewUser({...newUser, username: e.target.value})}
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Email:</label>
          <input
            type="email"
            value={newUser.email}
            onChange={(e) => setNewUser({...newUser, email: e.target.value})}
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Password:</label>
          <input
            type="password"
            value={newUser.password}
            onChange={(e) => setNewUser({...newUser, password: e.target.value})}
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>ID:</label>
          <input
            type="number"
            value={newUser.id}
            onChange={(e) => setNewUser({...newUser, id: e.target.value})}
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>

        <button 
          onClick={handleCreateUser}
          style={{
            background: '#4158D0',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '5px',
            cursor: 'pointer',
            width: '100%'
          }}
        >
          Crear Usuario
        </button>
      </div>
    </>
  )
}

export default CreateUser
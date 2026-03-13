import { useNavigate } from "react-router-dom"
import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"
import "./Login.css"

function Login() {
  const navigate = useNavigate()
  const { login } = useContext(AuthContext)

  const handleLogin = () => {
    login("fake-token-12345")
    navigate("/users")
  }

  return (
    <div className="container">
      <button className="btn" onClick={handleLogin}>
        Iniciar Sesión
      </button>
    </div>
  )
}

export default Login
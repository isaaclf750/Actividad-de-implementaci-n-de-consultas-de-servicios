import { useNavigate } from "react-router-dom"
import "./Home.css"

function Home() {
  const navigate = useNavigate()

  return (
    <div className="container">
      <button className="btn" onClick={() => navigate("/login")}>
        Ir al Login
      </button>
    </div>
  )
}

export default Home
import { Routes, Route } from "react-router-dom"

import Home from "./pages/Home"
import Login from "./pages/Login"
import UserList from "./pages/UserList"
import UserDetail from "./pages/UserDetail"
import CreateUser from "./pages/CreateUser"

import ProtectedRoutes from "./routes/ProtectedRoutes"

function App() {

  return (

    <Routes>

      {/* rutas públicas */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />

      {/* rutas protegidas */}
      <Route
        path="/users"
        element={
          <ProtectedRoutes>
            <UserList />
          </ProtectedRoutes>
        }
      />

      <Route
        path="/userDetail/:id"
        element={
          <ProtectedRoutes>
            <UserDetail />
          </ProtectedRoutes>
        }
      />

      <Route
        path="/createUser"
        element={
          <ProtectedRoutes>
            <CreateUser />
          </ProtectedRoutes>
        }
      />

    </Routes>

  )
}

export default App
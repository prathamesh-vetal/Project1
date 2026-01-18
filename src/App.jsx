import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './pages/login';
import Register from './pages/Register.jsx'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isRegistered, setIsRegistered] = useState(false)

  return (
    <div>

      {currentPage === "register" && <Register />}
      {currentPage === "login" && isLoggedIn ? (
        <h1>Welcome, Admin!</h1>
      ) : (
        <Login onLogin={() => setIsLoggedIn(true)} />
      )}
    </div>
  )
}
export default App
import React, { useState } from 'react'
import Login from './components/Login.jsx'
import Dashboard from './components/Dashboard.jsx'

export default function App() {
  const [currentUser, setCurrentUser] = useState(null)
  const [activePage, setActivePage] = useState('dashboard')

  const handleLogin = (user) => {
    setCurrentUser(user)
    setActivePage('dashboard')
  }

  const handleLogout = () => {
    setCurrentUser(null)
    setActivePage('dashboard')
  }

  if (!currentUser) {
    return <Login onLogin={handleLogin} />
  }

  return (
    <Dashboard
      user={currentUser}
      activePage={activePage}
      setActivePage={setActivePage}
      onLogout={handleLogout}
    />
  )
}

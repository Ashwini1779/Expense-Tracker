import React, { useState, useEffect } from 'react'
import { getUsers, createUser } from '../services/api.js'
import '../styles/Login.css'

export default function Login({ onLogin }) {
  const [users, setUsers] = useState([])
  const [selectedUserId, setSelectedUserId] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showCreate, setShowCreate] = useState(false)
  const [newName, setNewName] = useState('')
  const [newEmail, setNewEmail] = useState('')
  const [creating, setCreating] = useState(false)

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      setLoading(true)
      setError('')
      const res = await getUsers()
      setUsers(res.data)
    } catch (err) {
      setError('Could not reach backend. Make sure it is running on port 8080.')
    } finally {
      setLoading(false)
    }
  }

  const handleEnter = () => {
    if (!selectedUserId) return
    const user = users.find(u => String(u.id) === String(selectedUserId))
    if (user) onLogin(user)
  }

  const handleCreate = async () => {
    if (!newName.trim() || !newEmail.trim()) return
    setCreating(true)
    try {
      await createUser({ name: newName.trim(), email: newEmail.trim() })
      setNewName('')
      setNewEmail('')
      setShowCreate(false)
      await fetchUsers()
    } catch (err) {
      setError('Failed to create user.')
    } finally {
      setCreating(false)
    }
  }

  return (
    <div className="login-bg">
      <div className="login-noise" />
      <div className="login-orb login-orb-1" />
      <div className="login-orb login-orb-2" />

      <div className="login-card fade-in">
        <div className="login-logo">
          <span className="login-logo-icon">◈</span>
          <span className="login-logo-text">Xpense</span>
        </div>
        <p className="login-tagline">Your money, visualised.</p>

        {loading ? (
          <div className="login-loading">
            <span className="loading-spinner" />
            <span>Connecting…</span>
          </div>
        ) : (
          <>
            {error && <div className="login-error">{error}</div>}

            <div className="login-field">
              <label className="login-label">Select your account</label>
              <select
                className="login-select"
                value={selectedUserId}
                onChange={e => setSelectedUserId(e.target.value)}
              >
                <option value="">— choose a user —</option>
                {users.map(u => (
                  <option key={u.id} value={u.id}>
                    {u.name} ({u.email})
                  </option>
                ))}
              </select>
            </div>

            <button
              className="login-btn-primary"
              onClick={handleEnter}
              disabled={!selectedUserId}
            >
              Enter Dashboard →
            </button>

            <div className="login-divider"><span>or</span></div>

            {!showCreate ? (
              <button className="login-btn-ghost" onClick={() => setShowCreate(true)}>
                + Create new account
              </button>
            ) : (
              <div className="login-create fade-in">
                <input
                  className="login-input"
                  placeholder="Full name"
                  value={newName}
                  onChange={e => setNewName(e.target.value)}
                />
                <input
                  className="login-input"
                  placeholder="Email address"
                  type="email"
                  value={newEmail}
                  onChange={e => setNewEmail(e.target.value)}
                />
                <div className="login-create-actions">
                  <button className="login-btn-primary" onClick={handleCreate} disabled={creating}>
                    {creating ? <span className="loading-spinner" /> : 'Create & Continue'}
                  </button>
                  <button className="login-btn-ghost" onClick={() => setShowCreate(false)}>Cancel</button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

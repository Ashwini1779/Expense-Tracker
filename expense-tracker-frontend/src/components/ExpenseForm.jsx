import React, { useState } from 'react'
import { addExpense } from '../services/api.js'
import '../styles/ExpenseForm.css'

const PRESET_CATEGORIES = [
  { label: 'Food', emoji: '🍜' },
  { label: 'Travel', emoji: '✈️' },
  { label: 'Shopping', emoji: '🛍️' },
  { label: 'Bills', emoji: '📄' },
  { label: 'Health', emoji: '💊' },
  { label: 'Entertainment', emoji: '🎬' },
  { label: 'Education', emoji: '📚' },
  { label: 'Other', emoji: '📌' },
]

const today = new Date().toISOString().split('T')[0]

export default function ExpenseForm({ userId, onAdded }) {
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [date, setDate] = useState(today)
  const [category, setCategory] = useState('')
  const [customCat, setCustomCat] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const activeCategory = customCat.trim() || category

  const handleSubmit = async () => {
    if (!title.trim() || !amount || !date || !activeCategory) {
      setError('Please fill in all fields and select a category.')
      return
    }
    if (isNaN(Number(amount)) || Number(amount) <= 0) {
      setError('Amount must be a positive number.')
      return
    }

    setError('')
    setSubmitting(true)
    try {
      await addExpense(userId, {
        title: title.trim(),
        amount: Number(amount),
        category: activeCategory,
        date,
      })
      setTitle('')
      setAmount('')
      setDate(today)
      setCategory('')
      setCustomCat('')
      setSuccess(true)
      setTimeout(() => setSuccess(false), 2500)
      onAdded()
    } catch (err) {
      setError('Failed to add expense. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="form-card">
      <h2 className="form-title">
        <span className="form-title-icon">+</span>
        New Expense
      </h2>

      {error && <div className="form-error">{error}</div>}
      {success && <div className="form-success">✓ Expense added successfully!</div>}

      <div className="form-grid">
        <div className="form-field">
          <label className="form-label">Title</label>
          <input
            className="form-input"
            placeholder="e.g. Dinner with friends"
            value={title}
            onChange={e => setTitle(e.target.value)}
          />
        </div>

        <div className="form-field">
          <label className="form-label">Amount (₹)</label>
          <input
            className="form-input"
            type="number"
            min="0"
            step="0.01"
            placeholder="0.00"
            value={amount}
            onChange={e => setAmount(e.target.value)}
          />
        </div>

        <div className="form-field">
          <label className="form-label">Date</label>
          <input
            className="form-input"
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
          />
        </div>
      </div>

      <div className="form-field">
        <label className="form-label">Category</label>
        <div className="category-pills">
          {PRESET_CATEGORIES.map(cat => (
            <button
              key={cat.label}
              className={`category-pill ${category === cat.label && !customCat ? 'active' : ''}`}
              onClick={() => { setCategory(cat.label); setCustomCat('') }}
              type="button"
            >
              <span>{cat.emoji}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="form-field">
        <label className="form-label">Custom Category <span className="form-label-sub">(overrides selection)</span></label>
        <input
          className="form-input"
          placeholder="e.g. Gym, Pet care…"
          value={customCat}
          onChange={e => setCustomCat(e.target.value)}
        />
      </div>

      {activeCategory && (
        <div className="form-active-cat">
          Selected: <strong>{activeCategory}</strong>
        </div>
      )}

      <button
        className="form-submit"
        onClick={handleSubmit}
        disabled={submitting}
      >
        {submitting ? (
          <><span className="loading-spinner" /> Adding…</>
        ) : (
          'Add Expense'
        )}
      </button>
    </div>
  )
}

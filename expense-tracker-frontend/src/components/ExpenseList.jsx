import React from 'react'
import { deleteExpense } from '../services/api.js'
import '../styles/ExpenseList.css'

const CATEGORY_COLORS = {
  Food: 'orange',
  Travel: 'blue',
  Shopping: 'purple',
  Bills: 'red',
  Health: 'green',
  Entertainment: 'teal',
  Education: 'accent',
  Other: 'muted',
}

function getCategoryColor(cat) {
  return CATEGORY_COLORS[cat] || 'muted'
}

export default function ExpenseList({ expenses, userId, onDeleted, loading }) {
  const handleDelete = async (expenseId) => {
    if (!window.confirm('Delete this expense?')) return
    try {
      await deleteExpense(userId, expenseId)
      onDeleted()
    } catch (err) {
      alert('Failed to delete expense.')
    }
  }

  const sorted = [...(expenses || [])].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  )

  if (loading) {
    return (
      <div className="expense-list-card">
        <h2 className="expense-list-title">
          <span className="expense-list-title-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/>
              <line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/>
              <line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>
            </svg>
          </span>
          All Expenses
        </h2>
        <div className="expense-list-loading">
          <span className="loading-spinner" />
          <span>Loading expenses…</span>
        </div>
      </div>
    )
  }

  return (
    <div className="expense-list-card">
      <div className="expense-list-header">
        <h2 className="expense-list-title">
          <span className="expense-list-title-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/>
              <line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/>
              <line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>
            </svg>
          </span>
          All Expenses
        </h2>
        <span className="expense-list-count">{sorted.length} entries</span>
      </div>

      {sorted.length === 0 ? (
        <div className="expense-list-empty">
          <div className="expense-list-empty-icon">◈</div>
          <p>No expenses yet. Add your first one!</p>
        </div>
      ) : (
        <div className="expense-list-scroll">
          <table className="expense-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Date</th>
                <th className="text-right">Amount</th>
                <th className="text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((exp, i) => (
                <tr
                  key={exp.id}
                  className="expense-row fade-in"
                  style={{ animationDelay: `${i * 0.03}s` }}
                >
                  <td className="expense-title-cell">{exp.title}</td>
                  <td>
                    <span className={`expense-badge expense-badge--${getCategoryColor(exp.category)}`}>
                      {exp.category}
                    </span>
                  </td>
                  <td className="expense-date-cell">
                    {new Date(exp.date).toLocaleDateString('en-IN', {
                      day: '2-digit', month: 'short', year: 'numeric'
                    })}
                  </td>
                  <td className="expense-amount-cell text-right">
                    ₹{Number(exp.amount).toLocaleString('en-IN')}
                  </td>
                  <td className="text-center">
                    <button
                      className="expense-delete-btn"
                      onClick={() => handleDelete(exp.id)}
                      title="Delete expense"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/>
                        <path d="M10 11v6"/><path d="M14 11v6"/>
                        <path d="M9 6V4h6v2"/>
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

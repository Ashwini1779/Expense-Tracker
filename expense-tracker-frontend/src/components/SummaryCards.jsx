import React from 'react'
import '../styles/SummaryCards.css'

const cards = [
  {
    key: 'total',
    label: 'Total Expenses',
    color: 'accent',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/>
      </svg>
    ),
  },
  {
    key: 'daily',
    label: "Today's Spend",
    color: 'blue',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
  },
  {
    key: 'weekly',
    label: 'This Week',
    color: 'purple',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
      </svg>
    ),
  },
  {
    key: 'monthly',
    label: 'This Month',
    color: 'green',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
      </svg>
    ),
  },
]

export default function SummaryCards({ stats, loading }) {
  const getValue = (key) => {
    if (loading) return '—'
    const val = stats[key]
    if (val == null) return '₹0'
    return `₹${Number(val).toLocaleString('en-IN')}`
  }

  return (
    <div className="summary-grid">
      {cards.map((card, i) => (
        <div
          key={card.key}
          className={`summary-card summary-card--${card.color} fade-in`}
          style={{ animationDelay: `${i * 0.07}s` }}
        >
          <div className="summary-card-header">
            <div className={`summary-icon summary-icon--${card.color}`}>{card.icon}</div>
            <span className="summary-label">{card.label}</span>
          </div>
          <div className="summary-value">
            {loading ? <span className="loading-spinner" /> : getValue(card.key)}
          </div>
          <div className={`summary-bar summary-bar--${card.color}`} />
        </div>
      ))}
    </div>
  )
}

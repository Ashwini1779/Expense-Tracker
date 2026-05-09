import React, { useState, useEffect, useCallback } from 'react'
import Navbar from './Navbar.jsx'
import Sidebar from './Sidebar.jsx'
import SummaryCards from './SummaryCards.jsx'
import ExpenseForm from './ExpenseForm.jsx'
import ExpenseList from './ExpenseList.jsx'
import ExpensePieChart from './ExpensePieChart.jsx'
import ExpenseLineChart from './ExpenseLineChart.jsx'
import ExpenseBarChart from './ExpenseBarChart.jsx'
import {
  getExpenses,
  getTotalExpenses,
  getDailyExpenses,
  getWeeklyExpenses,
  getMonthlyExpenses,
} from '../services/api.js'
import '../styles/Dashboard.css'

const MONTH_NAMES = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']

/**
 * Spring Boot serialises LocalDate as [year, month, day] JSON array (month is 1-based).
 * Also handles plain "2026-05-07" strings.
 * Returns a local-timezone Date to avoid UTC-shift bugs.
 */
function parseExpenseDate(raw) {
  if (!raw) return null
  if (Array.isArray(raw)) {
    const [y, m, dd] = raw
    return new Date(y, m - 1, dd)          // local time — no UTC shift
  }
  if (typeof raw === 'string') {
    const [y, m, dd] = raw.split('-').map(Number)
    return new Date(y, m - 1, dd)          // local time — no UTC shift
  }
  return null
}

/** "2026-05-08" from a local Date — avoids toISOString() UTC shift */
function localDateKey(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`
}

function getISOWeek(d) {
  const tmp = new Date(d.getFullYear(), d.getMonth(), d.getDate())
  tmp.setDate(tmp.getDate() + 4 - (tmp.getDay() || 7))
  const yearStart = new Date(tmp.getFullYear(), 0, 1)
  return Math.ceil((((tmp - yearStart) / 86400000) + 1) / 7)
}

/** Monthly bar chart — sum per calendar month */
function buildMonthlyData(expenses) {
  const map = {}
  expenses.forEach(exp => {
    const d = parseExpenseDate(exp.date)
    if (!d) return
    const key   = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2,'0')}`
    const label = `${MONTH_NAMES[d.getMonth()]} ${d.getFullYear()}`
    if (!map[key]) map[key] = { month: label, total: 0 }
    map[key].total += Number(exp.amount) || 0
  })
  return Object.entries(map)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, v]) => v)
}

/**
 * Line chart — one entry per day in last 30 days, with both daily & weekly totals.
 * Both series share the SAME x-axis (date label) so the chart renders correctly.
 */
function buildTrendData(expenses) {
  // daily map: dateKey -> amount
  const dailyMap = {}
  // weekKey -> { weekLabel, sortKey, total }
  const weeklyMap = {}

  expenses.forEach(exp => {
    const d = parseExpenseDate(exp.date)
    if (!d) return
    const amount = Number(exp.amount) || 0

    // Daily
    const dk = localDateKey(d)
    dailyMap[dk] = (dailyMap[dk] || 0) + amount

    // Weekly
    const week = getISOWeek(d)
    const wk   = `${d.getFullYear()}-W${String(week).padStart(2,'0')}`
    if (!weeklyMap[wk]) weeklyMap[wk] = { total: 0, sortKey: wk }
    weeklyMap[wk].total += amount
  })

  // Build a per-day array for the last 30 days that had any data
  const sortedDays = Object.keys(dailyMap).sort().slice(-30)

  return sortedDays.map(dk => {
    const d     = new Date(...dk.split('-').map((v, i) => i === 1 ? Number(v) - 1 : Number(v)))
    const label = `${String(d.getDate()).padStart(2,'0')} ${MONTH_NAMES[d.getMonth()]}`
    const week  = getISOWeek(d)
    const wk    = `${d.getFullYear()}-W${String(week).padStart(2,'0')}`
    return {
      period: label,
      daily:  dailyMap[dk],
      weekly: weeklyMap[wk]?.total || 0,
    }
  })
}

export default function Dashboard({ user, activePage, setActivePage, onLogout }) {
  const [expenses, setExpenses] = useState([])
  const [stats, setStats] = useState({ total: 0, daily: 0, weekly: 0, monthly: 0 })
  const [loadingExpenses, setLoadingExpenses] = useState(true)
  const [loadingStats, setLoadingStats] = useState(true)
  const [error, setError] = useState('')

  // All chart data derived from the single expenses fetch
  const monthlyData = buildMonthlyData(expenses)
  const trendData   = buildTrendData(expenses)   // shared x-axis for line chart

  const fetchExpenses = useCallback(async () => {
    setLoadingExpenses(true)
    try {
      const res = await getExpenses(user.id)
      setExpenses(res.data || [])
    } catch {
      setError('Failed to load expenses.')
    } finally {
      setLoadingExpenses(false)
    }
  }, [user.id])

  const fetchStats = useCallback(async () => {
    setLoadingStats(true)
    try {
      const [totalRes, dailyRes, weeklyRes, monthlyRes] = await Promise.allSettled([
        getTotalExpenses(user.id),
        getDailyExpenses(user.id),
        getWeeklyExpenses(user.id),
        getMonthlyExpenses(user.id),
      ])
      const safeValue = (res) => {
        if (res.status === 'fulfilled') {
          const d = res.value.data
          if (typeof d === 'number') return d
          if (d && typeof d === 'object') return d.total ?? d.amount ?? d.value ?? 0
        }
        return 0
      }
      setStats({
        total:   safeValue(totalRes),
        daily:   safeValue(dailyRes),
        weekly:  safeValue(weeklyRes),
        monthly: safeValue(monthlyRes),
      })
    } catch {
      // non-fatal
    } finally {
      setLoadingStats(false)
    }
  }, [user.id])

  useEffect(() => {
    fetchExpenses()
    fetchStats()
  }, [fetchExpenses, fetchStats])

  const handleRefresh = () => { fetchExpenses(); fetchStats() }

  return (
    <div className="dashboard-root">
      <Navbar user={user} onLogout={onLogout} />
      <Sidebar activePage={activePage} setActivePage={setActivePage} />

      <main className="dashboard-main">
        {error && (
          <div className="dashboard-error">
            ⚠ {error}
            <button onClick={() => setError('')}>✕</button>
          </div>
        )}

        {activePage === 'dashboard' && (
          <div className="page fade-in">
            <div className="page-header">
              <div>
                <h1 className="page-title">Dashboard</h1>
                <p className="page-subtitle">Welcome back, {user.name.split(' ')[0]} 👋</p>
              </div>
              <button className="refresh-btn" onClick={handleRefresh}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="23 4 23 10 17 10"/>
                  <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
                </svg>
                Refresh
              </button>
            </div>
            <SummaryCards stats={stats} loading={loadingStats} />
            <div className="dashboard-charts-grid">
              <ExpensePieChart expenses={expenses} />
              <ExpenseBarChart monthlyData={monthlyData} />
            </div>
            <div className="dashboard-section-title">Recent Expenses</div>
            <ExpenseList
              expenses={expenses.slice(0, 5)}
              userId={user.id}
              onDeleted={handleRefresh}
              loading={loadingExpenses}
            />
          </div>
        )}

        {activePage === 'expenses' && (
          <div className="page fade-in">
            <div className="page-header">
              <div>
                <h1 className="page-title">Expenses</h1>
                <p className="page-subtitle">All your recorded transactions</p>
              </div>
            </div>
            <ExpenseList
              expenses={expenses}
              userId={user.id}
              onDeleted={handleRefresh}
              loading={loadingExpenses}
            />
          </div>
        )}

        {activePage === 'analytics' && (
          <div className="page fade-in">
            <div className="page-header">
              <div>
                <h1 className="page-title">Analytics</h1>
                <p className="page-subtitle">Visualise your spending patterns</p>
              </div>
            </div>
            <div className="analytics-grid">
              <ExpensePieChart expenses={expenses} />
              <ExpenseBarChart monthlyData={monthlyData} />
              <div className="analytics-full">
                <ExpenseLineChart trendData={trendData} />
              </div>
            </div>
          </div>
        )}

        {activePage === 'add' && (
          <div className="page fade-in">
            <div className="page-header">
              <div>
                <h1 className="page-title">Add Expense</h1>
                <p className="page-subtitle">Record a new transaction</p>
              </div>
            </div>
            <div className="add-page-grid">
              <ExpenseForm userId={user.id} onAdded={handleRefresh} />
              <div className="add-page-hint">
                <div className="hint-card">
                  <div className="hint-icon">💡</div>
                  <h4>Quick Tips</h4>
                  <ul>
                    <li>Use clear, descriptive titles</li>
                    <li>Select the most relevant category</li>
                    <li>Always enter the correct date</li>
                    <li>Use a custom category if none fit</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
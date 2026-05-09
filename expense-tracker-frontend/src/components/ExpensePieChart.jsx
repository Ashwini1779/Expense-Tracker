import React from 'react'
import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer
} from 'recharts'
import '../styles/Charts.css'

const COLORS = ['#f0a500', '#58a6ff', '#bc8cff', '#f85149', '#3fb950', '#39d0d8', '#ff7b45', '#8b949e']

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const entry = payload[0]
    return (
      <div className="chart-tooltip">
        <span className="chart-tooltip-label">{entry.name}</span>
        <span className="chart-tooltip-value">₹{Number(entry.value).toLocaleString('en-IN')}</span>
      </div>
    )
  }
  return null
}

export default function ExpensePieChart({ expenses }) {
  const categoryTotals = expenses.reduce((acc, exp) => {
    const key = exp.category || 'Other'
    acc[key] = (acc[key] || 0) + Number(exp.amount)
    return acc
  }, {})

  const data = Object.entries(categoryTotals).map(([name, value]) => ({ name, value }))

  return (
    <div className="chart-card">
      <h3 className="chart-title">Expenses by Category</h3>
      {data.length === 0 ? (
        <div className="chart-empty">No data yet</div>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={3}
              dataKey="value"
              isAnimationActive={true}
              animationDuration={600}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend
              iconType="circle"
              iconSize={8}
              formatter={(value) => (
                <span style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>{value}</span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}

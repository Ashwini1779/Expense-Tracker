import React from 'react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell
} from 'recharts'
import '../styles/Charts.css'

const MONTH_COLORS = [
  '#f0a500','#58a6ff','#bc8cff','#3fb950',
  '#39d0d8','#ff7b45','#f85149','#8b949e',
  '#f0a500','#58a6ff','#bc8cff','#3fb950'
]

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="chart-tooltip">
        <div className="chart-tooltip-label">{label}</div>
        <div style={{ color: 'var(--accent)', fontSize: '13px' }}>
          ₹{Number(payload[0].value).toLocaleString('en-IN')}
        </div>
      </div>
    )
  }
  return null
}

export default function ExpenseBarChart({ monthlyData }) {
  let data = []

  if (Array.isArray(monthlyData)) {
    data = monthlyData.map(item => ({
      month: item.month || item.period || item.label || '',
      total: item.total || item.amount || item.value || 0,
    }))
  }

  return (
    <div className="chart-card">
      <h3 className="chart-title">Monthly Expenditure</h3>
      {data.length === 0 ? (
        <div className="chart-empty">No monthly data yet</div>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
              axisLine={{ stroke: 'var(--border)' }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={v => `₹${v}`}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
            <Bar dataKey="total" name="Total" radius={[4, 4, 0, 0]} isAnimationActive={true} animationDuration={700}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={MONTH_COLORS[index % MONTH_COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}

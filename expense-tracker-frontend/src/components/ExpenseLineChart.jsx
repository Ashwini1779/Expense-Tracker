import React from 'react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer
} from 'recharts'
import '../styles/Charts.css'

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="chart-tooltip">
        <div className="chart-tooltip-label">{label}</div>
        {payload.map((p, i) => (
          <div key={i} style={{ color: p.color, fontSize: '13px' }}>
            {p.name}: ₹{Number(p.value).toLocaleString('en-IN')}
          </div>
        ))}
      </div>
    )
  }
  return null
}

export default function ExpenseLineChart({ trendData = [] }) {
  return (
    <div className="chart-card">
      <h3 className="chart-title">Daily &amp; Weekly Expense Trend</h3>
      {trendData.length === 0 ? (
        <div className="chart-empty">No trend data yet</div>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={trendData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis
              dataKey="period"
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
            <Tooltip content={<CustomTooltip />} />
            <Legend
              iconType="circle"
              iconSize={8}
              formatter={value => (
                <span style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>{value}</span>
              )}
            />
            <Line
              type="monotone"
              dataKey="daily"
              name="Daily"
              stroke="var(--accent)"
              strokeWidth={2.5}
              dot={{ r: 4, fill: 'var(--accent)', strokeWidth: 0 }}
              activeDot={{ r: 6 }}
              isAnimationActive={true}
            />
            <Line
              type="monotone"
              dataKey="weekly"
              name="Weekly"
              stroke="var(--blue)"
              strokeWidth={2.5}
              dot={{ r: 4, fill: 'var(--blue)', strokeWidth: 0 }}
              activeDot={{ r: 6 }}
              isAnimationActive={true}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}
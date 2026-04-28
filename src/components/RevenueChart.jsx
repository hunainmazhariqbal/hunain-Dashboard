import React from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

// Monthly revenue and expenses data
const data = [
  { month: 'Jan', Revenue: 42000, Expenses: 28000 },
  { month: 'Feb', Revenue: 55000, Expenses: 35000 },
  { month: 'Mar', Revenue: 48000, Expenses: 30000 },
  { month: 'Apr', Revenue: 61000, Expenses: 38000 },
  { month: 'May', Revenue: 67000, Expenses: 42000 },
  { month: 'Jun', Revenue: 63000, Expenses: 40000 },
  { month: 'Jul', Revenue: 65000, Expenses: 39000 },
  { month: 'Aug', Revenue: 70000, Expenses: 43000 },
  { month: 'Sep', Revenue: 72000, Expenses: 45000 },
  { month: 'Oct', Revenue: 75000, Expenses: 48000 },
  { month: 'Nov', Revenue: 80000, Expenses: 50000 },
  { month: 'Dec', Revenue: 88000, Expenses: 55000 },
]

// Custom tooltip for the chart
function CustomTooltip({ active, payload, label }) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg p-3">
        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1">{label}</p>
        {payload.map((entry) => (
          <p key={entry.name} className="text-xs" style={{ color: entry.color }}>
            {entry.name}: <span className="font-bold">${entry.value.toLocaleString()}</span>
          </p>
        ))}
      </div>
    )
  }
  return null
}

export default function RevenueChart() {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 shadow-sm border border-slate-100 dark:border-slate-700">
      {/* Header */}
      <div className="flex items-start justify-between mb-5">
        <div>
          <h3 className="text-base font-bold text-slate-800 dark:text-white">Revenue Overview</h3>
          <p className="text-xs text-slate-400 mt-0.5">Monthly revenue and expenses</p>
        </div>
        {/* Legend */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-indigo-500 inline-block"></span>
            <span className="text-xs text-slate-500 dark:text-slate-400">Revenue</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-slate-300 inline-block"></span>
            <span className="text-xs text-slate-500 dark:text-slate-400">Expenses</span>
          </div>
        </div>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={260}>
        <BarChart
          data={data}
          margin={{ top: 0, right: 0, left: -20, bottom: 0 }}
          barCategoryGap="30%"
          barGap={3}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 11, fill: '#94a3b8' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: '#94a3b8' }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `$${v / 1000}k`}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(99,102,241,0.05)' }} />
          <Bar dataKey="Revenue" fill="#6366f1" radius={[4, 4, 0, 0]} />
          <Bar dataKey="Expenses" fill="#cbd5e1" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

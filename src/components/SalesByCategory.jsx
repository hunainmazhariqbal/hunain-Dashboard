import React from 'react'
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

// Sales data by product category
const data = [
  { name: 'Electronics', value: 45, color: '#6366f1' },
  { name: 'Clothing',    value: 30, color: '#a78bfa' },
  { name: 'Books',       value: 15, color: '#34d399' },
  { name: 'Other',       value: 10, color: '#fbbf24' },
]

// Custom tooltip
function CustomTooltip({ active, payload }) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg p-3">
        <p className="text-sm font-semibold" style={{ color: payload[0].payload.color }}>
          {payload[0].name}
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Share: <span className="font-bold text-slate-800 dark:text-white">{payload[0].value}%</span>
        </p>
      </div>
    )
  }
  return null
}

export default function SalesByCategory() {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 shadow-sm border border-slate-100 dark:border-slate-700">
      {/* Header */}
      <div className="mb-4">
        <h3 className="text-base font-bold text-slate-800 dark:text-white">Sales by Category</h3>
        <p className="text-xs text-slate-400 mt-0.5">Product distribution</p>
      </div>

      {/* Donut Chart */}
      <div className="flex justify-center my-2">
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={3}
              dataKey="value"
              strokeWidth={0}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Legend with percentages */}
      <div className="space-y-2 mt-2">
        {data.map((item) => (
          <div key={item.name} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span
                className="w-3 h-3 rounded-full flex-shrink-0"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-sm text-slate-600 dark:text-slate-300">{item.name}</span>
            </div>
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              {item.value}%
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

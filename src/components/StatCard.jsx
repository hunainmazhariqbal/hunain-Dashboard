import React from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'

export default function StatCard({ title, value, icon: Icon, iconColor, iconBg, change, changeType, barColor }) {
  // changeType: 'up' | 'down'
  const isUp = changeType === 'up'

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow duration-200">
      {/* Top row: title + icon */}
      <div className="flex items-start justify-between mb-3">
        <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">{title}</p>
        <div className={`w-10 h-10 ${iconBg} rounded-xl flex items-center justify-center`}>
          <Icon size={20} className={iconColor} />
        </div>
      </div>

      {/* Value */}
      <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">{value}</h3>

      {/* Change indicator */}
      <div className="flex items-center gap-1.5 mb-4">
        {isUp ? (
          <TrendingUp size={14} className="text-emerald-500" />
        ) : (
          <TrendingDown size={14} className="text-red-500" />
        )}
        <span className={`text-xs font-semibold ${isUp ? 'text-emerald-500' : 'text-red-500'}`}>
          {change}
        </span>
        <span className="text-xs text-slate-400">vs last month</span>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
        <div
          className={`h-full ${barColor} rounded-full`}
          style={{ width: isUp ? '65%' : '35%' }}
        />
      </div>
    </div>
  )
}

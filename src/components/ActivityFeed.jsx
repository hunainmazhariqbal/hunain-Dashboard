import React from 'react'
import { ShoppingCart, UserPlus, CreditCard, AlertCircle, CheckCircle, Package } from 'lucide-react'

// Activity items data
const activities = [
  {
    id: 1,
    icon: UserPlus,
    iconBg: 'bg-indigo-100 dark:bg-indigo-900/30',
    iconColor: 'text-indigo-600 dark:text-indigo-400',
    message: 'New user registered',
    detail: 'Sarah Wilson just created an account.',
    time: '2 min ago',
  },
  {
    id: 2,
    icon: ShoppingCart,
    iconBg: 'bg-emerald-100 dark:bg-emerald-900/30',
    iconColor: 'text-emerald-600 dark:text-emerald-400',
    message: 'New order placed',
    detail: 'Order #ORD-007 has been placed for $1,249.',
    time: '15 min ago',
  },
  {
    id: 3,
    icon: CreditCard,
    iconBg: 'bg-yellow-100 dark:bg-yellow-900/30',
    iconColor: 'text-yellow-600 dark:text-yellow-400',
    message: 'Payment received',
    detail: 'Payment of $799 confirmed for order #ORD-005.',
    time: '1 hr ago',
  },
  {
    id: 4,
    icon: AlertCircle,
    iconBg: 'bg-red-100 dark:bg-red-900/30',
    iconColor: 'text-red-600 dark:text-red-400',
    message: 'Low stock alert',
    detail: 'iPhone 15 Pro Max only 5 units remaining.',
    time: '2 hr ago',
  },
  {
    id: 5,
    icon: Package,
    iconBg: 'bg-purple-100 dark:bg-purple-900/30',
    iconColor: 'text-purple-600 dark:text-purple-400',
    message: 'Order shipped',
    detail: 'Order #ORD-003 has been dispatched.',
    time: '3 hr ago',
  },
  {
    id: 6,
    icon: CheckCircle,
    iconBg: 'bg-teal-100 dark:bg-teal-900/30',
    iconColor: 'text-teal-600 dark:text-teal-400',
    message: 'Order delivered',
    detail: 'Order #ORD-001 has been delivered successfully.',
    time: '5 hr ago',
  },
]

export default function ActivityFeed() {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-700">
        <div>
          <h3 className="text-base font-bold text-slate-800 dark:text-white">Activity Feed</h3>
          <p className="text-xs text-slate-400 mt-0.5">Recent system activities</p>
        </div>
        <button className="text-sm text-indigo-600 dark:text-indigo-400 font-medium hover:underline">
          View all
        </button>
      </div>

      {/* Activity List */}
      <div className="divide-y divide-slate-100 dark:divide-slate-700">
        {activities.map((activity) => {
          const Icon = activity.icon
          return (
            <div key={activity.id} className="flex items-start gap-3 px-5 py-3.5 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors duration-150">
              {/* Icon */}
              <div className={`w-9 h-9 ${activity.iconBg} rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5`}>
                <Icon size={16} className={activity.iconColor} />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 leading-tight">
                  {activity.message}
                </p>
                <p className="text-xs text-slate-400 mt-0.5 truncate">{activity.detail}</p>
              </div>

              {/* Time */}
              <span className="text-xs text-slate-400 flex-shrink-0 mt-0.5">{activity.time}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

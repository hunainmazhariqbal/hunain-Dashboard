import React from 'react'

// Sample orders data
const orders = [
  { id: '#ORD-001', customer: 'Abdullah',  product: 'MacBook Pro 14"',   amount: '$2,499',  status: 'Delivered', date: 'Jan 15, 2024' },
  { id: '#ORD-002', customer: 'Ali',  product: 'Samsung Galaxy S24', amount: '$899',   status: 'Pending',   date: 'Jan 16, 2024' },
  { id: '#ORD-003', customer: 'Usman',   product: 'Sony Headphones',    amount: '$349',   status: 'Delivered', date: 'Jan 17, 2024' },
  { id: '#ORD-004', customer: 'Zohan',  product: 'iPad Air 5th Gen',   amount: '$749',   status: 'Cancelled', date: 'Jan 18, 2024' },
  { id: '#ORD-005', customer: 'Zulqurnain',  product: 'Apple Watch Ultra',  amount: '$799',   status: 'Processing',date: 'Jan 19, 2024' },
  { id: '#ORD-006', customer: 'Qadeer',   product: 'Nike Air Max 2024',  amount: '$189',   status: 'Delivered', date: 'Jan 20, 2024' },
]

// Status badge colors
function StatusBadge({ status }) {
  const styles = {
    Delivered:  'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
    Pending:    'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    Cancelled:  'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    Processing: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  }

  return (
    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${styles[status] || 'bg-slate-100 text-slate-500'}`}>
      {status}
    </span>
  )
}

export default function RecentOrders() {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-700">
        <div>
          <h3 className="text-base font-bold text-slate-800 dark:text-white">Recent Orders</h3>
          <p className="text-xs text-slate-400 mt-0.5">Latest customer orders</p>
        </div>
        <button className="text-sm text-indigo-600 dark:text-indigo-400 font-medium hover:underline">
          View all
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-700/50">
              <th className="text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider px-5 py-3">Order ID</th>
              <th className="text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider px-5 py-3">Customer</th>
              <th className="text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider px-5 py-3">Product</th>
              <th className="text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider px-5 py-3">Amount</th>
              <th className="text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider px-5 py-3">Status</th>
              <th className="text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider px-5 py-3">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
            {orders.map((order) => (
              <tr
                key={order.id}
                className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors duration-150 cursor-pointer"
              >
                <td className="px-5 py-3.5 text-sm font-medium text-indigo-600 dark:text-indigo-400">{order.id}</td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={`https://ui-avatars.com/api/?name=${encodeURIComponent(order.customer)}&background=e0e7ff&color=6366f1&size=32`}
                      alt={order.customer}
                      className="w-7 h-7 rounded-full"
                    />
                    <span className="text-sm text-slate-700 dark:text-slate-200 font-medium">{order.customer}</span>
                  </div>
                </td>
                <td className="px-5 py-3.5 text-sm text-slate-600 dark:text-slate-300">{order.product}</td>
                <td className="px-5 py-3.5 text-sm font-semibold text-slate-800 dark:text-white">{order.amount}</td>
                <td className="px-5 py-3.5">
                  <StatusBadge status={order.status} />
                </td>
                <td className="px-5 py-3.5 text-sm text-slate-500 dark:text-slate-400">{order.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

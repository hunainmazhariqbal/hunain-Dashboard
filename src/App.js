import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'
import StatCard from './components/StatCard'
import RevenueChart from './components/RevenueChart'
import SalesByCategory from './components/SalesByCategory'
import RecentOrders from './components/RecentOrders'
import ActivityFeed from './components/ActivityFeed'

import { DollarSign, Users, ShoppingCart, Eye } from 'lucide-react'

// ── Stat cards data 
const stats = [
  {
    title: 'Total Revenue',
    value: '$124,563',
    icon: DollarSign,
    iconColor: 'text-emerald-600',
    iconBg: 'bg-emerald-100 dark:bg-emerald-900/30',
    change: '+12.5%',
    changeType: 'up',
    barColor: 'bg-emerald-500',
  },
  {
    title: 'Active Users',
    value: '8,549',
    icon: Users,
    iconColor: 'text-blue-600',
    iconBg: 'bg-blue-100 dark:bg-blue-900/30',
    change: '+8.2%',
    changeType: 'up',
    barColor: 'bg-blue-500',
  },
  {
    title: 'Total Orders',
    value: '2,847',
    icon: ShoppingCart,
    iconColor: 'text-purple-600',
    iconBg: 'bg-purple-100 dark:bg-purple-900/30',
    change: '+15.3%',
    changeType: 'up',
    barColor: 'bg-purple-500',
  },
  {
    title: 'Page Views',
    value: '45,892',
    icon: Eye,
    iconColor: 'text-orange-600',
    iconBg: 'bg-orange-100 dark:bg-orange-900/30',
    change: '-2.1%',
    changeType: 'down',
    barColor: 'bg-orange-500',
  },
]

// ── Dashboard full content ─────
function DashboardContent() {
  return (
    <>
      {/* Stat Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <div className="lg:col-span-2">
          <RevenueChart />
        </div>
        <div className="lg:col-span-1">
          <SalesByCategory />
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <RecentOrders />
        </div>
        <div className="lg:col-span-1">
          <ActivityFeed />
        </div>
      </div>
    </>
  )
}

// ── Blank page shown for every other menu item ─────────────────────
function BlankPage({ title }) {
  return (
    <div className="flex flex-col items-center justify-center h-full min-h-[60vh] text-center">
   
      <div className="w-20 h-20 bg-indigo-100 dark:bg-indigo-900/30 rounded-2xl flex items-center justify-center mb-5">
        <span className="text-3xl">📄</span>
      </div>
      <h2 className="text-2xl font-bold text-slate-700 dark:text-slate-200 mb-2">
        {title}
      </h2>
      <p className="text-slate-400 dark:text-slate-500 text-sm">
        This page is under construction. Content coming soon.
      </p>
    </div>
  )
}

// ── App ───────────────────
export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [darkMode, setDarkMode] = useState(false)

 
  const [activeMenu, setActiveMenu] = useState('Dashboard')

  // Toggle dark mode
  const toggleDarkMode = () => {
    setDarkMode((prev) => {
      const next = !prev
      if (next) {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
      return next
    })
  }

 
  const isDashboard = activeMenu === 'Dashboard'

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 flex font-sans">

      {/* ── Sidebar ── */}
      <Sidebar
        isOpen={sidebarOpen}
        activeMenu={activeMenu}
        setActiveMenu={setActiveMenu}
      />

    
      <div
        className={`flex-1 flex flex-col min-h-screen transition-all duration-300 ease-in-out
          ${sidebarOpen ? 'ml-64' : 'ml-0'}`}
      >

        {/* ── Navbar ── */}
        <Navbar
          toggleSidebar={() => setSidebarOpen((prev) => !prev)}
          darkMode={darkMode}
          toggleDarkMode={toggleDarkMode}
          activeMenu={activeMenu}
        />

        {/* ── Page Content ── */}
        <main className="flex-1 p-5 md:p-6 overflow-y-auto">
          {isDashboard
            ? <DashboardContent />
            : <BlankPage title={activeMenu} />
          }
        </main>
      </div>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-20 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  )
}

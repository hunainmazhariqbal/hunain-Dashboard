import React, { useState } from 'react'
import {
  LayoutDashboard,
  BarChart2,
  Users,
  ShoppingCart,
  Package,
  CreditCard,
  MessageSquare,
  Calendar,
  FileText,
  Settings,
  Zap,
  ChevronDown,
} from 'lucide-react'

// ── Nav items — children[] = submenu items ──────────────────────────────────
const navItems = [
  {
    label: 'Dashboard',
    icon: LayoutDashboard,
    badge: 'New',
  },
  {
    label: 'Analytics',
    icon: BarChart2,
    children: ['Overview', 'Reports', 'Insights'],
  },
  {
    label: 'Users',
    icon: Users,
    badge: '2.4k',
    children: ['All Users', 'Roles', 'Permissions'],
  },
  {
    label: 'E-commerce',
    icon: ShoppingCart,
    children: ['Products', 'Orders', 'Coupons'],
  },
  {
    label: 'Inventory',
    icon: Package,
    badge: '847',
  },
  {
    label: 'Transactions',
    icon: CreditCard,
  },
  {
    label: 'Messages',
    icon: MessageSquare,
    badge: '12',
    badgeRed: true,
  },
  {
    label: 'Calendar',
    icon: Calendar,
  },
  {
    label: 'Reports',
    icon: FileText,
  },
  {
    label: 'Settings',
    icon: Settings,
  },
]

// ── Single nav item (with optional dropdown) ──────
function NavItem({ item, active, activeMenu, onSelect }) {
  const Icon = item.icon
  const hasChildren = item.children && item.children.length > 0

  // Each dropdown manages its own open/closed state
  const [open, setOpen] = useState(false)

  // Check if any child is currently active (to highlight parent)
  const childActive = hasChildren && item.children.includes(activeMenu)

  function handleClick() {
    if (hasChildren) {
      setOpen((prev) => !prev)
    } else {
      onSelect(item.label)
    }
  }

  function handleChildClick(child) {
    onSelect(child)
  }

  return (
    <li>
      {/* Parent button */}
      <button
        onClick={handleClick}
        className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium
          transition-all duration-200
          ${active || childActive
            ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30'
            : 'text-slate-300 hover:bg-white/10 hover:text-white'
          }`}
      >
        <Icon size={18} className="flex-shrink-0" />
        <span className="flex-1 text-left">{item.label}</span>

        {/* Badge (pink for New, grey for counts) */}
        {item.badge && !item.badgeRed && (
          <span className={`text-xs px-2 py-0.5 rounded-full font-semibold
            ${item.badge === 'New'
              ? 'bg-pink-500 text-white'
              : 'bg-indigo-200 text-indigo-700'}`}>
            {item.badge}
          </span>
        )}

        {/* Red badge for Messages */}
        {item.badgeRed && (
          <span className="text-xs px-2 py-0.5 rounded-full font-semibold bg-red-500 text-white">
            {item.badge}
          </span>
        )}

        {/* Rotating chevron for dropdown */}
        {hasChildren && (
          <ChevronDown
            size={14}
            className={`text-slate-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          />
        )}
      </button>

      {/* Dropdown submenu — animates open/closed */}
      {hasChildren && (
        <ul
          className={`overflow-hidden transition-all duration-300 ease-in-out
            ${open ? 'max-h-40 opacity-100 mt-1' : 'max-h-0 opacity-0'}`}
        >
          {item.children.map((child) => (
            <li key={child}>
              <button
                onClick={() => handleChildClick(child)}
                className={`w-full text-left text-sm py-2 pl-11 pr-4 rounded-lg
                  transition-colors duration-150
                  ${activeMenu === child
                    ? 'text-white font-semibold'
                    : 'text-slate-400 hover:text-white'
                  }`}
              >
                {/* Dot indicator */}
                <span className={`inline-block w-1.5 h-1.5 rounded-full mr-2 mb-0.5
                  ${activeMenu === child ? 'bg-indigo-400' : 'bg-slate-500'}`}
                />
                {child}
              </button>
            </li>
          ))}
        </ul>
      )}
    </li>
  )
}

// ── Sidebar ───────────────────────────────────────────────────────────────────
export default function Sidebar({ isOpen, activeMenu, setActiveMenu }) {
  return (
    <aside
      className={`fixed top-0 left-0 h-full z-30 flex flex-col w-64
        bg-gradient-to-b from-slate-900 to-slate-800
        transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
    >
      {/* Brand / Logo */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-white/10">
        <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/40">
          <Zap size={18} className="text-white" fill="white" />
        </div>
        <div>
          <h1 className="text-white font-bold text-base leading-tight">Nexus</h1>
          <p className="text-slate-400 text-xs">Admin Panel</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <ul className="space-y-1">
          {navItems.map((item) => (
            <NavItem
              key={item.label}
              item={item}
              active={activeMenu === item.label}
              activeMenu={activeMenu}
              onSelect={setActiveMenu}
            />
          ))}
        </ul>
      </nav>

      {/* User Profile at bottom */}
      <div className="px-4 py-4 border-t border-white/10">
        <div className="flex items-center gap-3">
          <img
            src="src\components\Hunain.png"
            alt="Hunain Mazhar"
            className="w-9 h-9 rounded-full ring-2 ring-indigo-500"
          />
          <div className="flex-1 min-w-0">
            <p className="text-white text-sm font-semibold truncate">Hunain Mazhar</p>
            <p className="text-slate-400 text-xs truncate">Administrator</p>
          </div>
        </div>
      </div>
    </aside>
  )
}

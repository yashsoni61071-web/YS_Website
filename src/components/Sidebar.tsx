import { Link, useLocation } from 'react-router-dom'
import { useSidebar } from '@/context/SidebarContext'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  Users,
  Calendar,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Home,
} from 'lucide-react'
import { clsx } from 'clsx'

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/societies', icon: Users, label: 'Societies' },
  { to: '/events', icon: Calendar, label: 'Events' },
  { to: '/ai', icon: Sparkles, label: 'AI' },
]

export function Sidebar() {
  const { collapsed, setCollapsed } = useSidebar()
  const location = useLocation()

  return (
    <>
      {/* Desktop sidebar */}
      <motion.aside
        className="hidden md:flex flex-col fixed left-0 top-0 z-40 h-screen rounded-r-3xl overflow-hidden backdrop-blur-xl bg-white/10 dark:bg-black/10 border-r border-white/20 dark:border-white/10 shadow-soft dark:shadow-soft-dark"
        initial={false}
        animate={{ width: collapsed ? 72 : 240 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
      >
        <div className="flex flex-col h-full py-4 min-w-0">
          <div className={clsx('flex items-center px-4', collapsed ? 'justify-center' : 'justify-between')}>
            <AnimatePresence mode="wait">
              {!collapsed && (
                <motion.div
                  key="logo"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2 overflow-hidden"
                >
                  <Home className="w-6 h-6 text-neon-cyan shrink-0" />
                  <span className="font-semibold text-slate-800 dark:text-slate-100 truncate">
                    SocietyHub
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
            <button
              type="button"
              onClick={() => setCollapsed(!collapsed)}
              className="p-2 rounded-2xl hover:bg-white/20 dark:hover:bg-black/20 transition-colors"
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {collapsed ? (
                <ChevronRight className="w-5 h-5 text-slate-600 dark:text-slate-300" />
              ) : (
                <ChevronLeft className="w-5 h-5 text-slate-600 dark:text-slate-300" />
              )}
            </button>
          </div>
          <nav className="flex-1 mt-6 px-3 space-y-1">
            {navItems.map(({ to, icon: Icon, label }) => {
              const isActive = location.pathname === to
              return (
                <Link
                  key={to}
                  to={to}
                  className={clsx(
                    'flex items-center gap-3 rounded-3xl px-4 py-3 transition-all duration-200',
                    isActive
                      ? 'bg-neon-cyan/20 dark:bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/30'
                      : 'hover:bg-white/20 dark:hover:bg-black/20 text-slate-600 dark:text-slate-400',
                  )}
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  <AnimatePresence mode="wait">
                    {!collapsed && (
                      <motion.span
                        key="label"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="font-medium truncate"
                      >
                        {label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </Link>
              )
            })}
          </nav>
        </div>
      </motion.aside>

      {/* Mobile bottom nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around py-2 px-2 rounded-t-3xl backdrop-blur-xl bg-white/10 dark:bg-black/10 border-t border-white/20 dark:border-white/10 safe-area-pb">
        {navItems.map(({ to, icon: Icon, label }) => {
          const isActive = location.pathname === to
          return (
            <Link
              key={to}
              to={to}
              className={clsx(
                'flex flex-col items-center gap-1 py-2 px-4 rounded-3xl min-w-[64px] transition-all',
                isActive
                  ? 'bg-neon-cyan/20 text-neon-cyan'
                  : 'text-slate-500 dark:text-slate-400',
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="text-xs font-medium">{label}</span>
            </Link>
          )
        })}
      </nav>
    </>
  )
}

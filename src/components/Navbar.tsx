import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Bell, ChevronDown, Home } from 'lucide-react'
import { ThemeToggle } from './ThemeToggle'
import { clsx } from 'clsx'

export function Navbar() {
  const [searchFocused, setSearchFocused] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [notifCount] = useState(3)

  return (
    <header className="sticky top-0 z-30 rounded-3xl mx-2 md:mx-4 mt-2 md:mt-4 mb-2 backdrop-blur-xl bg-white/10 dark:bg-black/10 border border-white/20 dark:border-white/10 shadow-soft dark:shadow-soft-dark">
      <div className="flex items-center justify-between gap-4 px-4 py-3">
        {/* Logo - only on mobile since sidebar has it on desktop */}
        <div className="flex items-center gap-2 md:gap-4 min-w-0">
          <div className="flex md:hidden items-center gap-2">
            <Home className="w-6 h-6 text-neon-cyan shrink-0" />
            <span className="font-semibold text-slate-800 dark:text-slate-100 truncate">
              SocietyHub
            </span>
          </div>

          {/* Search */}
          <div
            className={clsx(
              'flex-1 max-w-md flex items-center gap-2 rounded-3xl px-4 py-2.5 transition-all duration-300',
              'bg-white/50 dark:bg-black/20 border border-white/20 dark:border-white/10',
              searchFocused && 'ring-2 ring-neon-cyan/30 shadow-glow-cyan',
            )}
          >
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="search"
              placeholder="Search societies, events..."
              className="flex-1 min-w-0 bg-transparent border-none outline-none text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400"
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
            />
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* Notifications with pulse */}
          <button
            type="button"
            className="relative p-2.5 rounded-3xl backdrop-blur-xl bg-white/10 dark:bg-black/10 border border-white/20 dark:border-white/10 hover:shadow-glow-cyan transition-shadow"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5 text-slate-600 dark:text-slate-300" />
            {notifCount > 0 && (
              <>
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-neon-cyan animate-pulse" />
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] rounded-full bg-neon-purple text-[10px] font-bold text-white flex items-center justify-center">
                  {notifCount}
                </span>
              </>
            )}
          </button>

          {/* Theme toggle */}
          <ThemeToggle />

          {/* Profile dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setProfileOpen((o) => !o)}
              className="flex items-center gap-2 p-2 rounded-3xl backdrop-blur-xl bg-white/10 dark:bg-black/10 border border-white/20 dark:border-white/10 hover:shadow-soft transition-shadow"
            >
              <div className="w-8 h-8 rounded-2xl bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center text-white font-semibold text-sm">
                JD
              </div>
              <ChevronDown
                className={clsx('w-4 h-4 text-slate-500 transition-transform hidden sm:block', profileOpen && 'rotate-180')}
              />
            </button>
            <AnimatePresence>
              {profileOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    aria-hidden
                    onClick={() => setProfileOpen(false)}
                  />
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 top-full mt-2 z-50 w-48 rounded-3xl overflow-hidden backdrop-blur-xl bg-white/95 dark:bg-black/95 border border-white/20 dark:border-white/10 shadow-soft dark:shadow-soft-dark py-2"
                  >
                    <div className="px-4 py-2 border-b border-white/10 dark:border-white/10">
                      <p className="font-medium text-slate-800 dark:text-slate-100">John Doe</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">john@college.edu</p>
                    </div>
                    <button
                      type="button"
                      className="w-full px-4 py-2 text-left text-sm text-slate-600 dark:text-slate-300 hover:bg-white/20 dark:hover:bg-black/20"
                    >
                      Profile
                    </button>
                    <button
                      type="button"
                      className="w-full px-4 py-2 text-left text-sm text-slate-600 dark:text-slate-300 hover:bg-white/20 dark:hover:bg-black/20"
                    >
                      Settings
                    </button>
                    <button
                      type="button"
                      className="w-full px-4 py-2 text-left text-sm text-red-500 hover:bg-red-500/10"
                    >
                      Sign out
                    </button>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  )
}

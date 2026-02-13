import { Outlet, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Sidebar } from '@/components/Sidebar'
import { Navbar } from '@/components/Navbar'
import { useSidebar } from '@/context/SidebarContext'
import { clsx } from 'clsx'

export function MainLayout() {
  const { collapsed } = useSidebar()
  const location = useLocation()
  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <div
        className={clsx(
          'flex-1 flex flex-col min-w-0 transition-[padding] duration-300',
          collapsed ? 'md:pl-[72px]' : 'md:pl-[240px]',
        )}
      >
        <Navbar />
        <main className="flex-1 p-4 md:p-6 pb-24 md:pb-6 transition-[padding] duration-300">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}

import { motion } from 'framer-motion'
import { Sun, Moon } from 'lucide-react'
import { useTheme } from '@/context/ThemeContext'
import { clsx } from 'clsx'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={clsx(
        'relative w-12 h-12 rounded-3xl flex items-center justify-center overflow-hidden',
        'backdrop-blur-xl bg-white/10 dark:bg-black/10 border border-white/20 dark:border-white/10',
        'hover:shadow-glow-cyan focus:outline-none focus:ring-2 focus:ring-neon-cyan/50 transition-shadow duration-300',
      )}
    >
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        initial={false}
        animate={{
          rotate: isDark ? 0 : 0,
        }}
        transition={{ duration: 0.5, ease: 'easeInOut' }}
      >
        {/* Sun - rotates and sets when going to dark */}
        <motion.div
          className="absolute"
          initial={false}
          animate={{
            y: isDark ? 40 : 0,
            opacity: isDark ? 0 : 1,
            rotate: isDark ? 90 : 0,
            scale: isDark ? 0.5 : 1,
          }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          <Sun className="w-5 h-5 text-amber-400" strokeWidth={2} />
        </motion.div>

        {/* Moon - rises when going to dark */}
        <motion.div
          className="absolute"
          initial={false}
          animate={{
            y: isDark ? 0 : -40,
            opacity: isDark ? 1 : 0,
            rotate: isDark ? 0 : -90,
            scale: isDark ? 1 : 0.5,
          }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          <Moon className="w-5 h-5 text-slate-200" strokeWidth={2} />
        </motion.div>
      </motion.div>
    </button>
  )
}

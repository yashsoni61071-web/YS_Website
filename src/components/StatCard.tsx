import { motion, useSpring, useTransform } from 'framer-motion'
import { useEffect } from 'react'
import { clsx } from 'clsx'
import type { LucideIcon } from 'lucide-react'

interface StatCardProps {
  title: string
  value: number
  icon: LucideIcon
  trend?: { value: number; label: string }
  accent?: 'cyan' | 'purple'
  className?: string
}

function useCountUp(end: number, isVisible = true) {
  const spring = useSpring(0, { stiffness: 50, damping: 30 })
  useEffect(() => {
    if (isVisible) spring.set(end)
    else spring.set(0)
  }, [end, isVisible, spring])
  return spring
}

export function StatCard({ title, value, icon: Icon, trend, accent = 'cyan', className }: StatCardProps) {
  const count = useCountUp(value)
  const display = useTransform(count, (v) => Math.round(v).toString())
  const isCyan = accent === 'cyan'

  return (
    <motion.div
      className={clsx(
        'rounded-3xl backdrop-blur-xl bg-white/10 dark:bg-black/10 border border-white/20 dark:border-white/10',
        'shadow-soft dark:shadow-soft-dark p-6',
        'hover:shadow-glow-cyan dark:hover:shadow-glow-cyan transition-shadow duration-300',
        isCyan && 'hover:shadow-glow-cyan',
        !isCyan && 'hover:shadow-glow-purple',
        className,
      )}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ scale: 1.03, y: -4 }}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
          <motion.p
            className={clsx(
              'text-2xl font-bold mt-1',
              isCyan ? 'text-neon-cyan' : 'text-neon-purple',
            )}
          >
            {display}
          </motion.p>
          {trend && (
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{trend.label}</p>
          )}
        </div>
        <div
          className={clsx(
            'p-2 rounded-2xl',
            isCyan ? 'bg-neon-cyan/10 text-neon-cyan' : 'bg-neon-purple/10 text-neon-purple',
          )}
        >
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </motion.div>
  )
}

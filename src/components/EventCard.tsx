import { motion } from 'framer-motion'
import { Calendar, MapPin, Users } from 'lucide-react'
import { clsx } from 'clsx'

type EventStatus = 'upcoming' | 'live' | 'ended'

interface EventCardProps {
  title: string
  date: string
  time: string
  venue: string
  society: string
  capacity: number
  registered: number
  status: EventStatus
  className?: string
}

const statusConfig: Record<EventStatus, { label: string; className: string; pulse?: boolean }> = {
  upcoming: {
    label: 'Upcoming',
    className: 'bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/30',
    pulse: false,
  },
  live: {
    label: 'Live',
    className: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30',
    pulse: true,
  },
  ended: {
    label: 'Ended',
    className: 'bg-slate-500/20 text-slate-400 border border-slate-500/30',
    pulse: false,
  },
}

export function EventCard(p: EventCardProps) {
  const config = statusConfig[p.status]
  const fillPct = Math.min(100, (p.registered / p.capacity) * 100)

  return (
    <motion.div
      className={clsx(
        'rounded-3xl overflow-hidden cursor-pointer',
        'backdrop-blur-xl bg-white/10 dark:bg-black/10 border border-white/20 dark:border-white/10',
        'shadow-soft dark:shadow-soft-dark transition-all duration-300',
        'hover:shadow-glow-purple dark:hover:shadow-glow-purple hover:border-neon-purple/30 hover:-translate-y-1',
        'hover:bg-gradient-to-br hover:from-white/15 hover:to-transparent dark:hover:from-black/15',
        p.className,
      )}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <div className="p-6">
        <div className="flex items-start justify-between gap-2 mb-4">
          <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">{p.title}</h3>
          <span
            className={clsx(
              'shrink-0 px-3 py-1 rounded-2xl text-xs font-medium border',
              config.className,
              config.pulse && 'animate-pulse',
            )}
          >
            {config.label}
          </span>
        </div>
        <div className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 shrink-0 text-neon-purple" />
            <span>{p.date} · {p.time}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 shrink-0 text-neon-cyan" />
            <span>{p.venue}</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-500">{p.society}</p>
        </div>
        <div className="mt-4">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
              <Users className="w-3.5 h-3.5" />
              Capacity
            </span>
            <span className="font-medium text-slate-700 dark:text-slate-300">
              {p.registered}/{p.capacity}
            </span>
          </div>
          <div className="h-2 rounded-full bg-white/20 dark:bg-black/20 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple"
              initial={{ width: 0 }}
              animate={{ width: fillPct + '%' }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  )
}

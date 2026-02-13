import { motion } from 'framer-motion'
import { EventCard } from '@/components/EventCard'

const events = [
  {
    id: 1,
    title: 'HackNight 2025',
    date: 'Feb 18, 2025',
    time: '6:00 PM',
    venue: 'Main Auditorium',
    society: 'Tech Society',
    capacity: 200,
    registered: 156,
    status: 'upcoming' as const,
  },
  {
    id: 2,
    title: 'Dance Workshop',
    date: 'Feb 20, 2025',
    time: '4:00 PM',
    venue: 'Dance Studio',
    society: 'Cultural Committee',
    capacity: 50,
    registered: 50,
    status: 'upcoming' as const,
  },
  {
    id: 3,
    title: 'Startup Pitch Day',
    date: 'Feb 14, 2025',
    time: '2:00 PM',
    venue: 'E-Cell Hall',
    society: 'Entrepreneurship Cell',
    capacity: 80,
    registered: 80,
    status: 'live' as const,
  },
  {
    id: 4,
    title: 'Cricket Finals',
    date: 'Feb 22, 2025',
    time: '9:00 AM',
    venue: 'College Ground',
    society: 'Sports Club',
    capacity: 500,
    registered: 320,
    status: 'upcoming' as const,
  },
  {
    id: 5,
    title: 'Photography Exhibition',
    date: 'Feb 10, 2025',
    time: '10:00 AM',
    venue: 'Art Gallery',
    society: 'Photography Club',
    capacity: 100,
    registered: 100,
    status: 'ended' as const,
  },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
}

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
}

export default function Events() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Events</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">
          Browse and register for upcoming events.
        </p>
      </div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {events.map((ev) => (
          <motion.div key={ev.id} variants={item}>
            <EventCard
              title={ev.title}
              date={ev.date}
              time={ev.time}
              venue={ev.venue}
              society={ev.society}
              capacity={ev.capacity}
              registered={ev.registered}
              status={ev.status}
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}

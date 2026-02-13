import { motion } from 'framer-motion'
import { SocietyCard } from '@/components/SocietyCard'

const societies = [
  {
    id: 1,
    name: 'Tech Society',
    description: 'Coding, hackathons, and tech talks. Build projects and network with industry experts.',
    members: 320,
    category: 'Technical',
  },
  {
    id: 2,
    name: 'Cultural Committee',
    description: 'Dance, music, drama and cultural festivals. Celebrate diversity and creativity.',
    members: 280,
    category: 'Cultural',
  },
  {
    id: 3,
    name: 'Sports Club',
    description: 'Cricket, football, basketball and more. Regular practice and inter-college matches.',
    members: 450,
    category: 'Sports',
  },
  {
    id: 4,
    name: 'Literary Society',
    description: 'Debates, creative writing, and book clubs. Find your voice and share stories.',
    members: 120,
    category: 'Literary',
  },
  {
    id: 5,
    name: 'Photography Club',
    description: 'Workshops, photowalks, and exhibitions. Capture moments that matter.',
    members: 95,
    category: 'Arts',
  },
  {
    id: 6,
    name: 'Entrepreneurship Cell',
    description: 'Startup talks, pitch events, and mentorship. Turn ideas into ventures.',
    members: 180,
    category: 'Technical',
  },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

export default function Societies() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Societies</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">
          Explore and join college societies.
        </p>
      </div>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {societies.map((s) => (
          <motion.div key={s.id} variants={item}>
            <SocietyCard
              name={s.name}
              description={s.description}
              members={s.members}
              category={s.category}
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}

import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Users } from 'lucide-react'
import { clsx } from 'clsx'

interface SocietyCardProps {
  name: string
  description: string
  members: number
  category: string
  image?: string
  className?: string
}

export function SocietyCard(props: SocietyCardProps) {
  const { name, description, members, category, image, className } = props
  const cardRef = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState(false)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 })
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 })
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['8deg', '-8deg'])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-8deg', '8deg'])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const xPct = (e.clientX - rect.left) / rect.width - 0.5
    const yPct = (e.clientY - rect.top) / rect.height - 0.5
    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
    setHovered(false)
  }

  return (
    <motion.div
      ref={cardRef}
      className={clsx('perspective-[1000px]', className)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setHovered(true)}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <motion.div
        className={clsx(
          'rounded-3xl overflow-hidden cursor-pointer',
          'backdrop-blur-xl bg-white/10 dark:bg-black/10 border border-white/20 dark:border-white/10',
          'shadow-soft dark:shadow-soft-dark transition-shadow duration-300',
          hovered && 'shadow-glow-cyan dark:shadow-glow-cyan border-neon-cyan/30',
        )}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        whileHover={{ scale: 1.03, z: 8 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      >
        <div className="p-6 flex flex-col h-full" style={{ transform: 'translateZ(20px)' }}>
          <div className="h-24 rounded-2xl bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 mb-4 flex items-center justify-center overflow-hidden">
            {image ? (
              <img src={image} alt="" className="w-full h-full object-cover" />
            ) : (
              <span className="text-3xl font-bold text-neon-cyan/80">{name.charAt(0)}</span>
            )}
          </div>
          <span className="text-xs font-medium text-neon-cyan uppercase tracking-wider">
            {category}
          </span>
          <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mt-1">{name}</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 line-clamp-2 flex-1">
            {description}
          </p>
          <div className="flex items-center gap-2 mt-4 text-slate-500 dark:text-slate-400">
            <Users className="w-4 h-4" />
            <span className="text-sm">{members} members</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

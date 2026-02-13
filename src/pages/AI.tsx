import { motion } from 'framer-motion'
import { Sparkles, MessageCircle } from 'lucide-react'
import { GlassCard } from '@/components/GlassCard'

export default function AI() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">AI Recommendations</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">
          Get personalized society and event suggestions.
        </p>
      </div>

      <GlassCard className="relative overflow-hidden" hover={false}>
        <motion.div
          className="absolute inset-0 opacity-30"
          style={{
            background: 'radial-gradient(circle at 50% 50%, rgba(0,245,255,0.15) 0%, transparent 50%)',
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute top-4 right-4"
          animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
        >
          <Sparkles className="w-8 h-8 text-neon-cyan" />
        </motion.div>
        <div className="relative z-10">
          <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-neon-purple" />
            AI Recommendation Engine
          </h3>
          <p className="text-slate-600 dark:text-slate-400 mt-2 max-w-xl">
            Based on your interests and past activity, we recommend joining the Tech Society and
            registering for HackNight 2025. You might also like the Photography Club workshop next week.
          </p>
          <motion.button
            type="button"
            className="mt-4 px-5 py-2.5 rounded-3xl bg-gradient-to-r from-neon-cyan to-neon-purple text-white font-medium shadow-glow-cyan hover:shadow-glow-cyan-lg transition-shadow"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            View recommendations
          </motion.button>
        </div>
      </GlassCard>

      <FloatingChatbot />
    </div>
  )
}

function FloatingChatbot() {
  return (
    <motion.button
      type="button"
      aria-label="Open AI chat"
      className="fixed bottom-20 md:bottom-8 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-neon-cyan to-neon-purple text-white shadow-glow-cyan flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-neon-cyan/50"
      initial={false}
      animate={{
        y: [0, -6, 0],
      }}
      transition={{
        y: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
      }}
    >
      <motion.span
        className="absolute inset-0 rounded-full border-2 border-neon-cyan"
        animate={{
          scale: [1, 1.4, 1],
          opacity: [0.5, 0, 0.5],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeOut',
        }}
      />
      <MessageCircle className="w-6 h-6 relative z-10" />
    </motion.button>
  )
}

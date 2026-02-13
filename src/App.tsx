import { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MainLayout } from '@/layout/MainLayout'

const Dashboard = lazy(() => import('@/pages/Dashboard'))
const Societies = lazy(() => import('@/pages/Societies'))
const Events = lazy(() => import('@/pages/Events'))
const AI = lazy(() => import('@/pages/AI'))

function Fallback() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <motion.div
        className="w-10 h-10 rounded-full border-2 border-neon-cyan border-t-transparent"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      />
    </div>
  )
}

export default function App() {
  return (
    <Suspense fallback={<Fallback />}>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="societies" element={<Societies />} />
          <Route path="events" element={<Events />} />
          <Route path="ai" element={<AI />} />
        </Route>
      </Routes>
    </Suspense>
  )
}

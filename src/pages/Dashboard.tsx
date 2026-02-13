import { Users, Calendar, TrendingUp, Activity } from 'lucide-react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts'
import { StatCard } from '@/components/StatCard'
import { GlassCard } from '@/components/GlassCard'

const lineData = [
  { name: 'Mon', members: 120, events: 4 },
  { name: 'Tue', members: 135, events: 6 },
  { name: 'Wed', members: 148, events: 5 },
  { name: 'Thu', members: 155, events: 8 },
  { name: 'Fri', members: 168, events: 7 },
  { name: 'Sat', members: 172, events: 3 },
  { name: 'Sun', members: 180, events: 2 },
]

const doughnutData = [
  { name: 'Tech', value: 35, color: '#00f5ff' },
  { name: 'Cultural', value: 28, color: '#a855f7' },
  { name: 'Sports', value: 22, color: '#22c55e' },
  { name: 'Others', value: 15, color: '#f59e0b' },
]

const recentActivity = [
  { id: 1, text: 'New member joined Tech Society', time: '2m ago' },
  { id: 2, text: 'Event "HackNight" registration opened', time: '15m ago' },
  { id: 3, text: 'Cultural fest schedule published', time: '1h ago' },
  { id: 4, text: 'Sports Society practice at 5 PM', time: '2h ago' },
]

const upcomingEvents = [
  { id: 1, title: 'HackNight 2025', date: 'Feb 18', society: 'Tech' },
  { id: 2, title: 'Dance Workshop', date: 'Feb 20', society: 'Cultural' },
  { id: 3, title: 'Cricket Finals', date: 'Feb 22', society: 'Sports' },
]

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Dashboard</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Welcome back! Here’s your overview.</p>
      </div>

      {/* Stat cards - 8px grid = gap-2 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Societies"
          value={12}
          icon={Users}
          trend={{ value: 2, label: '+2 this month' }}
          accent="cyan"
        />
        <StatCard
          title="Upcoming Events"
          value={24}
          icon={Calendar}
          trend={{ value: 5, label: 'Next 7 days' }}
          accent="purple"
        />
        <StatCard
          title="Active Members"
          value={1248}
          icon={TrendingUp}
          trend={{ value: 12, label: '+12% from last week' }}
          accent="cyan"
        />
        <StatCard
          title="Activities Today"
          value={7}
          icon={Activity}
          accent="purple"
        />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard className="lg:col-span-2" hover={false}>
          <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-4">
            Weekly engagement
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
                <XAxis dataKey="name" className="text-xs" stroke="currentColor" />
                <YAxis className="text-xs" stroke="currentColor" />
                <Tooltip
                  contentStyle={{
                    borderRadius: '1rem',
                    border: '1px solid rgba(255,255,255,0.2)',
                    background: 'rgba(255,255,255,0.95)',
                  }}
                  labelStyle={{ color: '#0f172a' }}
                />
                <Line
                  type="monotone"
                  dataKey="members"
                  stroke="#00f5ff"
                  strokeWidth={2}
                  dot={{ fill: '#00f5ff' }}
                  name="Members"
                />
                <Line
                  type="monotone"
                  dataKey="events"
                  stroke="#a855f7"
                  strokeWidth={2}
                  dot={{ fill: '#a855f7' }}
                  name="Events"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
        <GlassCard hover={false}>
          <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-4">
            Society distribution
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={doughnutData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                  nameKey="name"
                >
                  {doughnutData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    borderRadius: '1rem',
                    border: '1px solid rgba(255,255,255,0.2)',
                  }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      {/* Recent activity + Upcoming events */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard hover={false}>
          <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-4">
            Recent activity
          </h3>
          <ul className="space-y-3">
            {recentActivity.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between py-2 px-3 rounded-2xl bg-white/5 dark:bg-black/5 border border-white/10 dark:border-white/5"
              >
                <span className="text-sm text-slate-700 dark:text-slate-300">{item.text}</span>
                <span className="text-xs text-slate-500 dark:text-slate-400">{item.time}</span>
              </li>
            ))}
          </ul>
        </GlassCard>
        <GlassCard hover={false}>
          <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-4">
            Upcoming events
          </h3>
          <ul className="space-y-3">
            {upcomingEvents.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between py-3 px-4 rounded-2xl bg-white/5 dark:bg-black/5 border border-white/10 dark:border-white/5 hover:border-neon-cyan/30 transition-colors"
              >
                <div>
                  <p className="font-medium text-slate-800 dark:text-slate-100">{item.title}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{item.society}</p>
                </div>
                <span className="text-sm font-medium text-neon-cyan">{item.date}</span>
              </li>
            ))}
          </ul>
        </GlassCard>
      </div>
    </div>
  )
}

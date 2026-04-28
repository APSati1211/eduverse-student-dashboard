import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import NextUpCards from '../components/dashboard/NextUpCards'
import DailyStreak from '../components/dashboard/DailyStreak'
import SkillRadar from '../components/dashboard/SkillRadar'
import WalletSnapshot from '../components/dashboard/WalletSnapshot'
import { getProfile, getDashboardSummary } from '../api'

export default function Dashboard() {
  const [user, setUser] = useState({ name: 'Ankur' })
  const [summary, setSummary] = useState({ session_time: '2h 34m today' })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      getProfile().catch(() => null),
      getDashboardSummary().catch(() => null),
    ])
      .then(([profileData, summaryData]) => {
        if (profileData) setUser(profileData)
        if (summaryData) setSummary(summaryData)
      })
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="space-y-6"
      >
        <div className="text-slate-400 text-sm">Loading dashboard...</div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Welcome back, {user.name || user.first_name || 'Student'}!</h1>
          <p className="text-sm text-slate-400 flex items-center gap-1 mt-1">
            <Sparkles className="w-4 h-4 text-eduverse-primary" />
            Your adaptive learning dashboard is ready
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-500">Current Session</p>
          <p className="text-sm text-white font-medium">{summary.session_time || summary.sessionTime || '0h 0m today'}</p>
        </div>
      </div>

      {/* Next Up Section */}
      <NextUpCards />

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-1 space-y-6">
          <DailyStreak />
          <WalletSnapshot />
        </div>

        {/* Right Column - Skill Radar */}
        <div className="lg:col-span-2">
          <SkillRadar />
        </div>
      </div>
    </motion.div>
  )
}


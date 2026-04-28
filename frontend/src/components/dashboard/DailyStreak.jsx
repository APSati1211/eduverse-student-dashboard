import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Flame, Calendar } from 'lucide-react'
import Card from '../common/Card'
import { getDailyStreak } from '../../api'

const weekDays = ['M', 'T', 'W', 'T', 'F', 'S', 'S']

const defaultStreak = {
  current_streak: 12,
  best_streak: 15,
  week_data: [true, true, true, true, true, false, false],
}

export default function DailyStreak() {
  const [streak, setStreak] = useState(defaultStreak)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getDailyStreak()
      .then(data => {
        if (data) setStreak(data)
      })
      .catch(() => {
        // fallback to default data
      })
      .finally(() => setLoading(false))
  }, [])

  const weekData = streak.week_data || streak.weekData || defaultStreak.week_data

  if (loading) {
    return <Card><div className="text-slate-400 text-sm">Loading streak...</div></Card>
  }

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-orange-500/10 rounded-lg">
            <Flame className="w-5 h-5 text-orange-500" />
          </div>
          <div>
            <h3 className="font-semibold text-white">Daily Streak</h3>
            <p className="text-xs text-slate-400">Keep learning every day!</p>
          </div>
        </div>
        <div className="text-right">
          <motion.span
            className="text-3xl font-bold text-orange-500"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
          >
            {streak.current_streak || streak.currentStreak}
          </motion.span>
          <p className="text-xs text-slate-400">days</p>
        </div>
      </div>

      {/* Week Calendar */}
      <div className="flex justify-between items-center">
        {weekDays.map((day, index) => (
          <div key={index} className="flex flex-col items-center gap-1">
            <span className="text-xs text-slate-500">{day}</span>
            <motion.div
              initial={weekData[index] ? { scale: 0 } : { scale: 1 }}
              animate={{ scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                weekData[index]
                  ? 'bg-orange-500/20 border border-orange-500/30'
                  : 'bg-eduverse-dark border border-eduverse-border'
              }`}
            >
              {weekData[index] && (
                <Flame className="w-4 h-4 text-orange-500" />
              )}
            </motion.div>
          </div>
        ))}
      </div>

      <div className="mt-4 p-3 bg-orange-500/5 border border-orange-500/10 rounded-lg">
        <p className="text-xs text-orange-400 text-center">
          🔥 You're on fire! {((streak.best_streak || streak.bestStreak) - (streak.current_streak || streak.currentStreak))} more days to beat your record of {streak.best_streak || streak.bestStreak} days.
        </p>
      </div>
    </Card>
  )
}


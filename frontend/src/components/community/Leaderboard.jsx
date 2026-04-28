import { useState } from 'react'
import { Trophy, Medal, Crown, TrendingUp, Flame, Zap } from 'lucide-react'
import { motion } from 'framer-motion'
import Card from '../common/Card'

const leaderboardData = {
  global: [
    { rank: 1, name: 'Alex Chen', xp: 15420, streak: 45, avatar: 'AC', badge: 'crown' },
    { rank: 2, name: 'Maria Garcia', xp: 14250, streak: 38, avatar: 'MG', badge: 'medal' },
    { rank: 3, name: 'James Wilson', xp: 13890, streak: 32, avatar: 'JW', badge: 'medal' },
    { rank: 4, name: 'You', xp: 12450, streak: 12, avatar: 'YO', badge: null, isCurrentUser: true },
    { rank: 5, name: 'Priya Patel', xp: 12100, streak: 28, avatar: 'PP', badge: null },
    { rank: 6, name: 'David Kim', xp: 11560, streak: 15, avatar: 'DK', badge: null },
    { rank: 7, name: 'Emma Thompson', xp: 11200, streak: 22, avatar: 'ET', badge: null },
    { rank: 8, name: 'Carlos Rivera', xp: 10890, streak: 19, avatar: 'CR', badge: null },
  ],
  org: [
    { rank: 1, name: 'You', xp: 12450, streak: 12, avatar: 'YO', badge: 'crown', isCurrentUser: true },
    { rank: 2, name: 'Sarah Lee', xp: 11200, streak: 20, avatar: 'SL', badge: 'medal' },
    { rank: 3, name: 'Mike Johnson', xp: 10500, streak: 8, avatar: 'MJ', badge: 'medal' },
    { rank: 4, name: 'Lisa Wang', xp: 9800, streak: 15, avatar: 'LW', badge: null },
    { rank: 5, name: 'Tom Brown', xp: 9200, streak: 10, avatar: 'TB', badge: null },
  ],
}

export default function Leaderboard() {
  const [scope, setScope] = useState('global')
  const data = leaderboardData[scope]

  return (
    <Card>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-mastery-gold" />
          <h3 className="font-semibold text-white">Leaderboard</h3>
        </div>
        <div className="flex bg-eduverse-dark border border-eduverse-border rounded-lg p-1">
          <button
            onClick={() => setScope('global')}
            className={`px-3 py-1 text-xs rounded-md transition-colors ${
              scope === 'global' ? 'bg-eduverse-primary text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Global
          </button>
          <button
            onClick={() => setScope('org')}
            className={`px-3 py-1 text-xs rounded-md transition-colors ${
              scope === 'org' ? 'bg-eduverse-primary text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Organization
          </button>
        </div>
      </div>

      <div className="space-y-2">
        {data.map((user, index) => (
          <motion.div
            key={user.rank}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${
              user.isCurrentUser 
                ? 'bg-eduverse-primary/10 border border-eduverse-primary/30' 
                : 'hover:bg-eduverse-dark'
            }`}
          >
            {/* Rank */}
            <div className="w-8 flex justify-center">
              {user.badge === 'crown' ? (
                <Crown className="w-5 h-5 text-yellow-400" />
              ) : user.badge === 'medal' ? (
                <Medal className={`w-5 h-5 ${user.rank === 2 ? 'text-slate-300' : 'text-amber-600'}`} />
              ) : (
                <span className="text-sm text-slate-500 font-medium">{user.rank}</span>
              )}
            </div>

            {/* Avatar */}
            <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold ${
              user.isCurrentUser 
                ? 'bg-eduverse-primary text-white' 
                : 'bg-eduverse-dark border border-eduverse-border text-slate-300'
            }`}>
              {user.avatar}
            </div>

            {/* Name & Stats */}
            <div className="flex-1 min-w-0">
              <p className={`text-sm font-medium truncate ${user.isCurrentUser ? 'text-eduverse-primary' : 'text-white'}`}>
                {user.name} {user.isCurrentUser && '(You)'}
              </p>
              <div className="flex items-center gap-3 text-xs text-slate-500">
                <div className="flex items-center gap-1">
                  <Zap className="w-3 h-3" />
                  {user.xp.toLocaleString()} XP
                </div>
                <div className="flex items-center gap-1">
                  <Flame className="w-3 h-3 text-orange-500" />
                  {user.streak} days
                </div>
              </div>
            </div>

            {/* Rank Change */}
            <div className="flex items-center gap-1 text-xs text-green-400">
              <TrendingUp className="w-3 h-3" />
              +{Math.floor(Math.random() * 5) + 1}
            </div>
          </motion.div>
        ))}
      </div>
    </Card>
  )
}


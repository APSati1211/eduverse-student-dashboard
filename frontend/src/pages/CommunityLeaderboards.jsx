import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Trophy, Users, MessageSquare } from 'lucide-react'
import Leaderboard from '../components/community/Leaderboard'
import PeerAssist from '../components/community/PeerAssist'
import Card from '../components/common/Card'
import { getLeaderboard, getForumPosts } from '../api'

export default function CommunityLeaderboards() {
  const [stats, setStats] = useState({
    globalRank: 4,
    activeLearners: 1247,
    forumPosts: 89,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      getLeaderboard('global').catch(() => null),
      getForumPosts().catch(() => null),
    ])
      .then(([leaderboardData, postsData]) => {
        const newStats = { ...stats }
        if (Array.isArray(leaderboardData)) {
          const myEntry = leaderboardData.find(e => e.is_me || e.isMe)
          if (myEntry) newStats.globalRank = myEntry.rank
          newStats.activeLearners = leaderboardData.length
        }
        if (Array.isArray(postsData)) {
          newStats.forumPosts = postsData.length
        }
        setStats(newStats)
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
        <div className="text-slate-400 text-sm">Loading community...</div>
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
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <Trophy className="w-6 h-6 text-mastery-gold" />
          Community & Leaderboards
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Compete, collaborate, and earn recognition
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-mastery-gold/10 rounded-lg">
              <Trophy className="w-5 h-5 text-mastery-gold" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">#{stats.globalRank}</p>
              <p className="text-xs text-slate-400">Global Rank</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-eduverse-primary/10 rounded-lg">
              <Users className="w-5 h-5 text-eduverse-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{stats.activeLearners.toLocaleString()}</p>
              <p className="text-xs text-slate-400">Active Learners</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-eduverse-accent/10 rounded-lg">
              <MessageSquare className="w-5 h-5 text-eduverse-accent" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{stats.forumPosts}</p>
              <p className="text-xs text-slate-400">Forum Posts</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Leaderboard />
        <PeerAssist />
      </div>
    </motion.div>
  )
}


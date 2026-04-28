import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Target, RotateCcw, Code, ArrowRight, Lock, Clock } from 'lucide-react'
import Card from '../common/Card'
import Badge from '../common/Badge'
import { getNextUpItems } from '../../api'

const iconMap = {
  Target,
  RotateCcw,
  Code,
}

const defaultCards = [
  {
    id: 1,
    item_type: 'challenge',
    title: 'Advanced React Hooks',
    subtitle: 'Next unlocked concept in Full-Stack Course',
    icon_name: 'Target',
    icon_color: 'text-eduverse-primary',
    icon_bg: 'bg-eduverse-primary/10',
    badge: 'The Challenge',
    badge_variant: 'primary',
    action_text: 'Start Learning',
    progress: 0,
    estimated_time: '45 min',
  },
  {
    id: 2,
    item_type: 'review',
    title: 'JavaScript Closures',
    subtitle: 'Mastered 3 weeks ago - Needs refreshing',
    icon_name: 'RotateCcw',
    icon_color: 'text-yellow-400',
    icon_bg: 'bg-yellow-400/10',
    badge: 'The Review',
    badge_variant: 'warning',
    action_text: 'Review Now',
    progress: 85,
    estimated_time: '15 min',
  },
  {
    id: 3,
    item_type: 'lab',
    title: 'Build a REST API',
    subtitle: 'Pending coding challenge - Node.js Lab 4',
    icon_name: 'Code',
    icon_color: 'text-eduverse-accent',
    icon_bg: 'bg-eduverse-accent/10',
    badge: 'The Lab',
    badge_variant: 'accent',
    action_text: 'Open Lab',
    progress: 30,
    estimated_time: '90 min',
  },
]

export default function NextUpCards() {
  const [cards, setCards] = useState(defaultCards)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getNextUpItems()
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setCards(data)
        }
      })
      .catch(() => {
        // fallback to default data
      })
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return <div className="text-slate-400 text-sm">Loading next up...</div>
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white">Next Up</h2>
        <span className="text-xs text-slate-400">Powered by BKT Algorithm</span>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {cards.map((card, index) => {
          const Icon = iconMap[card.icon_name] || Target
          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full flex flex-col">
                <div className="flex items-start justify-between mb-3">
                  <div className={`p-2 rounded-lg ${card.icon_bg || 'bg-eduverse-primary/10'}`}>
                    <Icon className={`w-5 h-5 ${card.icon_color || 'text-eduverse-primary'}`} />
                  </div>
                  <Badge variant={card.badge_variant || 'primary'}>{card.badge || 'Next'}</Badge>
                </div>
                <h3 className="font-semibold text-white mb-1">{card.title}</h3>
                <p className="text-sm text-slate-400 mb-4 flex-1">{card.subtitle}</p>

                {/* Progress */}
                <div className="mb-3">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-400">Progress</span>
                    <span className="text-white">{card.progress}%</span>
                  </div>
                  <div className="h-1.5 bg-eduverse-dark rounded-full overflow-hidden">
                    <div
                      className="h-full bg-eduverse-primary rounded-full transition-all"
                      style={{ width: `${card.progress}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-xs text-slate-500">
                    <Clock className="w-3 h-3" />
                    {card.estimated_time || card.estimatedTime}
                  </div>
                  <button className="flex items-center gap-1 text-sm text-eduverse-primary hover:text-eduverse-secondary transition-colors">
                    {card.action_text || card.actionText}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </Card>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}


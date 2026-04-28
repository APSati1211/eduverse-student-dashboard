import { motion, AnimatePresence } from 'framer-motion'
import { X, Play, FileText, HelpCircle, Lock, CheckCircle, Circle } from 'lucide-react'
import Button from '../common/Button'
import Badge from '../common/Badge'

export default function NodeModal({ node, onClose }) {
  const status = node.data?.status || 'locked'
  const mastery = node.data?.mastery || 0

  const statusConfig = {
    mastered: { icon: CheckCircle, color: 'text-green-400', bg: 'bg-green-500/10', label: 'Mastered' },
    unlocked: { icon: Circle, color: 'text-eduverse-primary', bg: 'bg-eduverse-primary/10', label: 'Ready to Learn' },
    locked: { icon: Lock, color: 'text-slate-500', bg: 'bg-slate-700/10', label: 'Locked' },
  }

  const config = statusConfig[status]
  const StatusIcon = config.icon

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-eduverse-surface border border-eduverse-border rounded-xl p-6 w-full max-w-md shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-xl font-bold text-white">{node.data?.label}</h3>
              <div className="flex items-center gap-2 mt-1">
                <div className={`flex items-center gap-1 px-2 py-1 rounded ${config.bg}`}>
                  <StatusIcon className={`w-3 h-3 ${config.color}`} />
                  <span className={`text-xs ${config.color}`}>{config.label}</span>
                </div>
                {mastery > 0 && (
                  <Badge variant="mastery">{mastery}% Mastery</Badge>
                )}
              </div>
            </div>
            <button onClick={onClose} className="p-1 hover:bg-eduverse-dark rounded-lg transition-colors">
              <X className="w-5 h-5 text-slate-400" />
            </button>
          </div>

          {/* Description */}
          <p className="text-sm text-slate-400 mb-6">
            Learn the fundamentals and advanced concepts of {node.data?.label}. 
            This module includes video lectures, interactive quizzes, and hands-on labs.
          </p>

          {/* Prerequisites (if locked) */}
          {status === 'locked' && (
            <div className="mb-4 p-3 bg-yellow-500/5 border border-yellow-500/10 rounded-lg">
              <p className="text-xs text-yellow-400 font-medium mb-1">Prerequisites Required</p>
              <p className="text-xs text-slate-400">Complete previous nodes to unlock this concept.</p>
            </div>
          )}

          {/* Actions */}
          <div className="grid grid-cols-3 gap-2">
            <Button 
              variant="primary" 
              size="sm" 
              icon={Play}
              disabled={status === 'locked'}
              className="flex-1"
            >
              Watch Video
            </Button>
            <Button 
              variant="secondary" 
              size="sm" 
              icon={HelpCircle}
              disabled={status === 'locked'}
            >
              Take Quiz
            </Button>
            <Button 
              variant="secondary" 
              size="sm" 
              icon={FileText}
              disabled={status === 'locked'}
            >
              Read Notes
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}


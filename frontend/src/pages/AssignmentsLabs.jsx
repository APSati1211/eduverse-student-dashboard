import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FlaskConical, Code, FileText, MessageSquare } from 'lucide-react'
import CodingSandbox from '../components/assignments/CodingSandbox'
import SubmissionPortal from '../components/assignments/SubmissionPortal'
import FeedbackPanel from '../components/assignments/FeedbackPanel'
import { getAssignments, getCodingProblems } from '../api'

const tabs = [
  { id: 'coding', label: 'Coding Labs', icon: Code },
  { id: 'submissions', label: 'Submissions', icon: FileText },
  { id: 'feedback', label: 'AI Feedback', icon: MessageSquare },
]

export default function AssignmentsLabs() {
  const [activeTab, setActiveTab] = useState('coding')
  const [assignments, setAssignments] = useState([])
  const [problems, setProblems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      getAssignments().catch(() => []),
      getCodingProblems().catch(() => []),
    ])
      .then(([assignmentsData, problemsData]) => {
        if (Array.isArray(assignmentsData)) setAssignments(assignmentsData)
        if (Array.isArray(problemsData)) setProblems(problemsData)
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
        <div className="text-slate-400 text-sm">Loading assignments...</div>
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
          <FlaskConical className="w-6 h-6 text-eduverse-primary" />
          Assignments & Labs
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Practice coding, submit assignments, and get AI-powered feedback
        </p>
      </div>

      {/* Tabs */}
      <div className="flex bg-eduverse-surface border border-eduverse-border rounded-lg p-1 w-fit">
        {tabs.map((tab) => {
          const Icon = tab.icon
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 text-sm rounded-md transition-colors ${
                activeTab === tab.id
                  ? 'bg-eduverse-primary text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* Content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
      >
        {activeTab === 'coding' && <CodingSandbox problems={problems} />}
        {activeTab === 'submissions' && <SubmissionPortal assignments={assignments} />}
        {activeTab === 'feedback' && <FeedbackPanel />}
      </motion.div>
    </motion.div>
  )
}


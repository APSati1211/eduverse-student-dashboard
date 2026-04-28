import { CheckCircle, AlertTriangle, Lightbulb, MessageSquare } from 'lucide-react'
import Card from '../common/Card'

const feedbackItems = [
  {
    type: 'strength',
    icon: CheckCircle,
    color: 'text-green-400',
    bg: 'bg-green-500/10',
    border: 'border-green-500/20',
    title: 'Strong Thesis Statement',
    message: 'Your thesis clearly articulates the ethical concerns surrounding AI bias in hiring algorithms.',
  },
  {
    type: 'improvement',
    icon: AlertTriangle,
    color: 'text-yellow-400',
    bg: 'bg-yellow-500/10',
    border: 'border-yellow-500/20',
    title: 'Needs More Citations',
    message: 'Consider adding peer-reviewed sources to support your argument on algorithmic fairness.',
  },
  {
    type: 'suggestion',
    icon: Lightbulb,
    color: 'text-eduverse-primary',
    bg: 'bg-eduverse-primary/10',
    border: 'border-eduverse-primary/20',
    title: 'Suggested Structure',
    message: 'Try organizing your counter-arguments section before the conclusion for better flow.',
  },
]

export default function FeedbackPanel() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white">AI Pre-Grading Feedback</h2>
        <span className="text-xs bg-eduverse-accent/10 text-eduverse-accent px-2 py-1 rounded-full border border-eduverse-accent/20">
          AI Powered
        </span>
      </div>

      <Card>
        <div className="flex items-center gap-3 mb-4 p-3 bg-eduverse-dark rounded-lg">
          <div className="w-12 h-12 rounded-full bg-eduverse-primary/20 flex items-center justify-center">
            <span className="text-lg font-bold text-eduverse-primary">B+</span>
          </div>
          <div>
            <p className="text-sm text-white font-medium">Preliminary Grade</p>
            <p className="text-xs text-slate-400">Based on rubric analysis and content quality</p>
          </div>
        </div>

        <div className="space-y-3">
          {feedbackItems.map((item, idx) => {
            const Icon = item.icon
            return (
              <div 
                key={idx} 
                className={`p-3 rounded-lg border ${item.bg} ${item.border}`}
              >
                <div className="flex items-start gap-2">
                  <Icon className={`w-4 h-4 ${item.color} mt-0.5 flex-shrink-0`} />
                  <div>
                    <h4 className={`text-sm font-medium ${item.color}`}>{item.title}</h4>
                    <p className="text-xs text-slate-300 mt-1">{item.message}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-4 p-3 bg-eduverse-dark rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <MessageSquare className="w-4 h-4 text-slate-400" />
            <span className="text-xs text-slate-400">Instructor Note</span>
          </div>
          <p className="text-xs text-slate-300 italic">
            "Good work so far! Please address the citation concerns before final submission. 
            This is AI-generated preliminary feedback - final grading will be done by me."
          </p>
        </div>
      </Card>
    </div>
  )
}


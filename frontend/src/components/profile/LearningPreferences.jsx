import { useState } from 'react'
import { BookOpen, Video, FileText, Clock, Brain, Sun, Moon } from 'lucide-react'
import Card from '../common/Card'

const preferences = [
  {
    id: 'content-format',
    icon: BookOpen,
    title: 'Preferred Content Format',
    description: 'How do you learn best?',
    options: [
      { value: 'video', label: 'Video', icon: Video },
      { value: 'text', label: 'Text', icon: FileText },
      { value: 'mixed', label: 'Mixed', icon: Brain },
    ],
  },
  {
    id: 'session-length',
    icon: Clock,
    title: 'Session Length',
    description: 'Your ideal learning session duration',
    options: [
      { value: 'short', label: 'Short (15-30 min)' },
      { value: 'medium', label: 'Medium (30-60 min)' },
      { value: 'long', label: 'Long (60+ min)' },
    ],
  },
  {
    id: 'difficulty',
    icon: Brain,
    title: 'Difficulty Preference',
    description: 'How challenging should content be?',
    options: [
      { value: 'beginner', label: 'Beginner Friendly' },
      { value: 'adaptive', label: 'Adaptive' },
      { value: 'challenging', label: 'Challenging' },
    ],
  },
  {
    id: 'theme',
    icon: Sun,
    title: 'Theme Preference',
    description: 'Your visual preference',
    options: [
      { value: 'dark', label: 'Dark Mode', icon: Moon },
      { value: 'light', label: 'Light Mode', icon: Sun },
      { value: 'auto', label: 'Auto' },
    ],
  },
]

export default function LearningPreferences() {
  const [selected, setSelected] = useState({
    'content-format': 'mixed',
    'session-length': 'medium',
    'difficulty': 'adaptive',
    'theme': 'dark',
  })

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Brain className="w-5 h-5 text-eduverse-primary" />
        <h3 className="font-semibold text-white">Learning Preferences</h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {preferences.map((pref) => {
          const Icon = pref.icon
          return (
            <Card key={pref.id}>
              <div className="flex items-center gap-2 mb-3">
                <Icon className="w-4 h-4 text-eduverse-primary" />
                <div>
                  <h4 className="text-sm font-semibold text-white">{pref.title}</h4>
                  <p className="text-xs text-slate-400">{pref.description}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {pref.options.map((option) => {
                  const OptionIcon = option.icon
                  const isSelected = selected[pref.id] === option.value
                  return (
                    <button
                      key={option.value}
                      onClick={() => setSelected(prev => ({ ...prev, [pref.id]: option.value }))}
                      className={`p-2 rounded-lg border text-xs transition-all ${
                        isSelected
                          ? 'bg-eduverse-primary/20 border-eduverse-primary text-eduverse-primary'
                          : 'bg-eduverse-dark border-eduverse-border text-slate-400 hover:text-white'
                      }`}
                    >
                      <div className="flex flex-col items-center gap-1">
                        {OptionIcon && <OptionIcon className="w-4 h-4" />}
                        <span>{option.label}</span>
                      </div>
                    </button>
                  )
                })}
              </div>
            </Card>
          )
        })}
      </div>

      <div className="p-3 bg-eduverse-primary/5 border border-eduverse-primary/10 rounded-lg">
        <p className="text-xs text-eduverse-primary text-center">
          The Adaptive Engine will use these preferences to personalize your learning experience.
        </p>
      </div>
    </div>
  )
}


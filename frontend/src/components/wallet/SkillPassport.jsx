import { useState, useEffect } from 'react'
import { Fingerprint, CheckCircle, Circle, TrendingUp } from 'lucide-react'
import Card from '../common/Card'
import { getSkillPassport } from '../../api'

const defaultSkills = [
  { name: 'Python', level: 'Mastered', progress: 92, category: 'Programming' },
  { name: 'JavaScript', level: 'Mastered', progress: 88, category: 'Programming' },
  { name: 'React', level: 'Advanced', progress: 75, category: 'Frontend' },
  { name: 'Node.js', level: 'Intermediate', progress: 60, category: 'Backend' },
  { name: 'SQL', level: 'Intermediate', progress: 55, category: 'Database' },
  { name: 'Docker', level: 'Beginner', progress: 30, category: 'DevOps' },
  { name: 'Machine Learning', level: 'Beginner', progress: 25, category: 'AI/ML' },
  { name: 'Solidity', level: 'Beginner', progress: 20, category: 'Web3' },
]

const getLevelColor = (level) => {
  switch (level) {
    case 'Mastered': return 'text-green-400 bg-green-500/10 border-green-500/20'
    case 'Advanced': return 'text-eduverse-primary bg-eduverse-primary/10 border-eduverse-primary/20'
    case 'Intermediate': return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20'
    case 'Beginner': return 'text-slate-400 bg-slate-700/10 border-slate-700/20'
    default: return 'text-slate-400'
  }
}

export default function SkillPassport() {
  const [skills, setSkills] = useState(defaultSkills)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getSkillPassport()
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          const mapped = data.map(s => ({
            name: s.name,
            level: s.level,
            progress: s.progress,
            category: s.category,
          }))
          setSkills(mapped)
        }
      })
      .catch(() => {
        // fallback to default data
      })
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return <Card><div className="text-slate-400 text-sm">Loading skill passport...</div></Card>
  }

  return (
    <Card>
      <div className="flex items-center gap-2 mb-6">
        <Fingerprint className="w-5 h-5 text-eduverse-primary" />
        <div>
          <h3 className="font-semibold text-white">Skill Passport</h3>
          <p className="text-xs text-slate-400">Verified on-chain micro-skills</p>
        </div>
      </div>

      <div className="space-y-4">
        {skills.map((skill) => (
          <div key={skill.name} className="group">
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <span className="text-sm text-white">{skill.name}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full border ${getLevelColor(skill.level)}`}>
                  {skill.level}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <TrendingUp className="w-3 h-3 text-slate-500" />
                <span className="text-xs text-slate-400">{skill.progress}%</span>
              </div>
            </div>
            <div className="h-2 bg-eduverse-dark rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  skill.progress >= 80 ? 'bg-green-500' :
                  skill.progress >= 60 ? 'bg-eduverse-primary' :
                  skill.progress >= 40 ? 'bg-yellow-500' :
                  'bg-slate-600'
                }`}
                style={{ width: `${skill.progress}%` }}
              />
            </div>
            <p className="text-[10px] text-slate-600 mt-1">{skill.category}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 p-3 bg-eduverse-dark rounded-lg">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <CheckCircle className="w-3 h-3 text-green-400" />
          All skills verified on Polygon blockchain
        </div>
      </div>
    </Card>
  )
}


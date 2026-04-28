import { useState, useEffect } from 'react'
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts'
import Card from '../common/Card'
import { getSkillRadar } from '../../api'

const defaultData = [
  { subject: 'Logic', A: 85, fullMark: 100 },
  { subject: 'Syntax', A: 70, fullMark: 100 },
  { subject: 'Architecture', A: 60, fullMark: 100 },
  { subject: 'Algorithms', A: 75, fullMark: 100 },
  { subject: 'Debugging', A: 90, fullMark: 100 },
  { subject: 'Design', A: 55, fullMark: 100 },
]

export default function SkillRadar() {
  const [data, setData] = useState(defaultData)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getSkillRadar()
      .then(apiData => {
        if (Array.isArray(apiData) && apiData.length > 0) {
          const mapped = apiData.map(item => ({
            subject: item.subject,
            A: item.score,
            fullMark: item.full_mark || item.fullMark || 100,
          }))
          setData(mapped)
        }
      })
      .catch(() => {
        // fallback to default data
      })
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return <Card><div className="text-slate-400 text-sm">Loading skill radar...</div></Card>
  }

  return (
    <Card>
      <div className="mb-4">
        <h3 className="font-semibold text-white">Skill Radar</h3>
        <p className="text-xs text-slate-400">Your proficiency across domains</p>
      </div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
            <PolarGrid stroke="#334155" />
            <PolarAngleAxis
              dataKey="subject"
              tick={{ fill: '#94a3b8', fontSize: 12 }}
            />
            <PolarRadiusAxis
              angle={30}
              domain={[0, 100]}
              tick={{ fill: '#64748b', fontSize: 10 }}
            />
            <Radar
              name="Skills"
              dataKey="A"
              stroke="#6366f1"
              strokeWidth={2}
              fill="#6366f1"
              fillOpacity={0.2}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}


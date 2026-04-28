import { motion } from 'framer-motion'
import { GitBranch, Info } from 'lucide-react'
import SkillTree from '../components/learning-path/SkillTree'
import Card from '../components/common/Card'

export default function MyLearningPath() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <GitBranch className="w-6 h-6 text-eduverse-primary" />
            My Learning Path
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Interactive knowledge graph showing your progress
          </p>
        </div>
      </div>

      {/* Legend & Info */}
      <Card className="flex items-center gap-3">
        <Info className="w-5 h-5 text-eduverse-primary flex-shrink-0" />
        <p className="text-sm text-slate-400">
          Click on any node to view details. Locked nodes show prerequisites. 
          Green nodes are mastered, pulsing blue nodes are ready to learn.
        </p>
      </Card>

      {/* Skill Tree */}
      <div className="bg-eduverse-surface border border-eduverse-border rounded-xl overflow-hidden">
        <SkillTree />
      </div>
    </motion.div>
  )
}


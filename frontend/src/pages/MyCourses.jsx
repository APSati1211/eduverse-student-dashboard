import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BookOpen } from 'lucide-react'
import CourseList from '../components/courses/CourseList'
import CoursePlayer from '../components/courses/CoursePlayer'

export default function MyCourses() {
  const [selectedCourse, setSelectedCourse] = useState(null)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <AnimatePresence mode="wait">
        {selectedCourse ? (
          <motion.div
            key="player"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <CoursePlayer 
              course={selectedCourse} 
              onBack={() => setSelectedCourse(null)} 
            />
          </motion.div>
        ) : (
          <motion.div
            key="list"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="space-y-6"
          >
            <div>
              <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-eduverse-primary" />
                My Courses
              </h1>
              <p className="text-sm text-slate-400 mt-1">
                Continue where you left off or explore new content
              </p>
            </div>
            <CourseList onSelectCourse={setSelectedCourse} />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}


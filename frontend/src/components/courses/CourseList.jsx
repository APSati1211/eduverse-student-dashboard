import { useState, useEffect } from 'react'
import { Search, Clock, BookOpen, ChevronRight, Filter } from 'lucide-react'
import Card from '../common/Card'
import { getCourses, getEnrollments } from '../../api'

const defaultCourses = [
  {
    id: 1,
    title: 'Full-Stack Web Development',
    instructor: 'Dr. Sarah Chen',
    progress: 65,
    totalLessons: 48,
    completedLessons: 31,
    estimatedTime: '12h 30m remaining',
    thumbnail: '💻',
    category: 'development',
    lastAccessed: '2 hours ago',
  },
  {
    id: 2,
    title: 'Data Structures & Algorithms',
    instructor: 'Prof. Michael Ross',
    progress: 40,
    totalLessons: 36,
    completedLessons: 14,
    estimatedTime: '18h 45m remaining',
    thumbnail: '📊',
    category: 'computer_science',
    lastAccessed: '1 day ago',
  },
  {
    id: 3,
    title: 'Machine Learning Fundamentals',
    instructor: 'Dr. Priya Patel',
    progress: 20,
    totalLessons: 52,
    completedLessons: 10,
    estimatedTime: '28h 15m remaining',
    thumbnail: '🤖',
    category: 'ai_ml',
    lastAccessed: '3 days ago',
  },
  {
    id: 4,
    title: 'Blockchain Development',
    instructor: 'Alex Nakamoto',
    progress: 10,
    totalLessons: 30,
    completedLessons: 3,
    estimatedTime: '15h 20m remaining',
    thumbnail: '⛓️',
    category: 'web3',
    lastAccessed: '1 week ago',
  },
]

export default function CourseList({ onSelectCourse }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [courses, setCourses] = useState(defaultCourses)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      getCourses().catch(() => []),
      getEnrollments().catch(() => []),
    ])
      .then(([coursesData, enrollmentsData]) => {
        if (!Array.isArray(coursesData) || coursesData.length === 0) {
          setLoading(false)
          return
        }

        // Build enrollment lookup by course ID
        const enrollmentMap = {}
        if (Array.isArray(enrollmentsData)) {
          enrollmentsData.forEach(enr => {
            const cid = enr.course?.id || enr.course_id
            if (cid) enrollmentMap[cid] = enr
          })
        }

        const mapped = coursesData.map(c => {
          const enr = enrollmentMap[c.id]
          return {
            id: c.id,
            title: c.title,
            instructor: c.instructor,
            progress: enr?.progress || c.progress || 0,
            totalLessons: c.total_lessons || 0,
            completedLessons: enr?.completed_lessons || enr?.completedLessons || 0,
            estimatedTime: c.estimated_time || '',
            thumbnail: c.thumbnail || '💻',
            category: c.category || 'development',
            lastAccessed: enr?.last_accessed || enr?.lastAccessed || c.last_accessed || '',
          }
        })
        setCourses(mapped)
      })
      .catch(() => {
        // fallback to default data
      })
      .finally(() => setLoading(false))
  }, [])

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = filter === 'all' || course.category.toLowerCase().replace(/_/g, ' ') === filter.toLowerCase()
    return matchesSearch && matchesFilter
  })

  if (loading) {
    return <div className="text-slate-400 text-sm">Loading courses...</div>
  }

  return (
    <div className="space-y-4">
      {/* Search & Filter */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search courses..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-eduverse-surface border border-eduverse-border rounded-lg pl-10 pr-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-eduverse-primary"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400" />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="bg-eduverse-surface border border-eduverse-border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-eduverse-primary"
          >
            <option value="all">All Categories</option>
            <option value="development">Development</option>
            <option value="computer science">Computer Science</option>
            <option value="ai ml">AI/ML</option>
            <option value="web3">Web3</option>
          </select>
        </div>
      </div>

      {/* Course Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredCourses.map((course) => (
          <Card key={course.id} className="group cursor-pointer" onClick={() => onSelectCourse(course)}>
            <div className="flex gap-4">
              <div className="w-16 h-16 rounded-xl bg-eduverse-dark border border-eduverse-border flex items-center justify-center text-3xl flex-shrink-0">
                {course.thumbnail}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-1">
                  <h3 className="font-semibold text-white truncate">{course.title}</h3>
                  <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-eduverse-primary transition-colors" />
                </div>
                <p className="text-sm text-slate-400 mb-2">{course.instructor}</p>
                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <div className="flex items-center gap-1">
                    <BookOpen className="w-3 h-3" />
                    {course.completedLessons}/{course.totalLessons} lessons
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {course.estimatedTime}
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mt-3">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-400">Progress</span>
                    <span className="text-white">{course.progress}%</span>
                  </div>
                  <div className="h-1.5 bg-eduverse-dark rounded-full overflow-hidden">
                    <div
                      className="h-full bg-eduverse-primary rounded-full transition-all"
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}


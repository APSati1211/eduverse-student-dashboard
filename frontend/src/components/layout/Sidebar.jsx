import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  GitBranch,
  BookOpen,
  FlaskConical,
  Wallet,
  Bot,
  Trophy,
  UserCog,
  ChevronLeft,
  ChevronRight,
  GraduationCap
} from 'lucide-react'

const menuItems = [
  { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/learning-path', icon: GitBranch, label: 'My Learning Path' },
  { path: '/courses', icon: BookOpen, label: 'My Courses' },
  { path: '/assignments', icon: FlaskConical, label: 'Assignments & Labs' },
  { path: '/wallet', icon: Wallet, label: 'Wallet & Credentials' },
  { path: '/ai-mentor', icon: Bot, label: 'AI Mentor' },
  { path: '/community', icon: Trophy, label: 'Community' },
  { path: '/profile', icon: UserCog, label: 'Profile & Settings' },
]

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 80 : 260 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="fixed left-0 top-0 h-screen bg-eduverse-dark border-r border-eduverse-border z-50 flex flex-col"
    >
      {/* Logo */}
      <div className="h-16 flex items-center px-4 border-b border-eduverse-border">
        <GraduationCap className="w-8 h-8 text-eduverse-primary flex-shrink-0" />
        <AnimatePresence>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="ml-3 font-bold text-xl gradient-text whitespace-nowrap"
            >
              EduVerse 2.0
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center px-3 py-3 rounded-lg transition-all duration-200 group ${
                  isActive
                    ? 'bg-eduverse-primary/20 text-eduverse-primary border border-eduverse-primary/30'
                    : 'text-slate-400 hover:bg-eduverse-surface hover:text-white'
                }`
              }
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              <AnimatePresence>
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: 'auto' }}
                    exit={{ opacity: 0, width: 0 }}
                    className="ml-3 text-sm font-medium whitespace-nowrap overflow-hidden"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
              {item.path === '/ai-mentor' && !collapsed && (
                <span className="ml-auto text-[10px] bg-eduverse-accent/20 text-eduverse-accent px-2 py-0.5 rounded-full">
                  NEW
                </span>
              )}
            </NavLink>
          )
        })}
      </nav>

      {/* Collapse Toggle */}
      <div className="p-3 border-t border-eduverse-border">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center p-2 rounded-lg hover:bg-eduverse-surface text-slate-400 hover:text-white transition-colors"
        >
          {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
        </button>
      </div>
    </motion.aside>
  )
}


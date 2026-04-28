import { useState } from 'react'
import { Play, Pause, Volume2, Maximize, SkipBack, SkipForward, Search, Highlighter, MessageSquare, FileText } from 'lucide-react'
import Card from '../common/Card'
import Button from '../common/Button'
import AIChat from './AIChat'
import AutoNotes from './AutoNotes'

export default function CoursePlayer({ course, onBack }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [activeTab, setActiveTab] = useState('chat')
  const [progress, setProgress] = useState(35)

  // Mock heatmap data - timestamps where students re-watched
  const heatmapData = [
    { start: 15, end: 25, intensity: 0.8 },
    { start: 45, end: 55, intensity: 0.9 },
    { start: 78, end: 85, intensity: 0.6 },
  ]

  return (
    <div className="space-y-4">
      {/* Back Button */}
      <button onClick={onBack} className="text-sm text-slate-400 hover:text-white transition-colors">
        ← Back to Courses
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Main Player */}
        <div className="lg:col-span-2 space-y-4">
          {/* Video Player */}
          <div className="relative bg-black rounded-xl overflow-hidden aspect-video">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur flex items-center justify-center mb-4 mx-auto cursor-pointer hover:bg-white/20 transition-colors"
                  onClick={() => setIsPlaying(!isPlaying)}>
                  {isPlaying ? (
                    <Pause className="w-8 h-8 text-white" />
                  ) : (
                    <Play className="w-8 h-8 text-white ml-1" />
                  )}
                </div>
                <p className="text-sm text-slate-400">Click to play preview</p>
              </div>
            </div>

            {/* Controls */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
              {/* Progress bar with heatmap */}
              <div className="relative h-1 bg-white/20 rounded-full mb-3 cursor-pointer">
                {/* Heatmap overlays */}
                {heatmapData.map((segment, idx) => (
                  <div
                    key={idx}
                    className="absolute h-full bg-yellow-500/50 rounded-full"
                    style={{
                      left: `${segment.start}%`,
                      width: `${segment.end - segment.start}%`,
                    }}
                    title={`Complex section: ${segment.start}% - ${segment.end}%`}
                  />
                ))}
                <div 
                  className="h-full bg-eduverse-primary rounded-full"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <SkipBack className="w-4 h-4 text-white/70 hover:text-white cursor-pointer" />
                  <button onClick={() => setIsPlaying(!isPlaying)}>
                    {isPlaying ? (
                      <Pause className="w-5 h-5 text-white" />
                    ) : (
                      <Play className="w-5 h-5 text-white" />
                    )}
                  </button>
                  <SkipForward className="w-4 h-4 text-white/70 hover:text-white cursor-pointer" />
                  <span className="text-xs text-white/70">12:34 / 45:20</span>
                </div>
                <div className="flex items-center gap-3">
                  <Volume2 className="w-4 h-4 text-white/70 hover:text-white cursor-pointer" />
                  <Maximize className="w-4 h-4 text-white/70 hover:text-white cursor-pointer" />
                </div>
              </div>
            </div>
          </div>

          {/* Video Info */}
          <Card>
            <h2 className="text-xl font-bold text-white mb-2">Lesson 14: Advanced React Hooks - useEffect Deep Dive</h2>
            <p className="text-sm text-slate-400 mb-4">
              Learn how to properly use useEffect for side effects, cleanup functions, and dependency arrays. 
              We'll cover common pitfalls and best practices.
            </p>
            
            {/* Timestamp Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search within video (powered by Whisper)..."
                className="w-full bg-eduverse-dark border border-eduverse-border rounded-lg pl-10 pr-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-eduverse-primary"
              />
            </div>

            {/* Heatmap Legend */}
            <div className="flex items-center gap-2 mt-3 text-xs text-slate-500">
              <Highlighter className="w-3 h-3 text-yellow-500" />
              <span>Yellow sections indicate complex content frequently re-watched by students</span>
            </div>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Tabs */}
          <div className="flex bg-eduverse-surface border border-eduverse-border rounded-lg p-1">
            <button
              onClick={() => setActiveTab('chat')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm rounded-md transition-colors ${
                activeTab === 'chat' ? 'bg-eduverse-primary text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              AI Chat
            </button>
            <button
              onClick={() => setActiveTab('notes')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm rounded-md transition-colors ${
                activeTab === 'notes' ? 'bg-eduverse-primary text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <FileText className="w-4 h-4" />
              Auto Notes
            </button>
          </div>

          {activeTab === 'chat' ? <AIChat /> : <AutoNotes />}
        </div>
      </div>
    </div>
  )
}


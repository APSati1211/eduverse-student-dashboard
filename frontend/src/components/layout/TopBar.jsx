import { Bell, Search, Flame, Zap } from 'lucide-react'

export default function TopBar() {
  return (
    <header className="h-16 bg-eduverse-dark/80 backdrop-blur-lg border-b border-eduverse-border flex items-center justify-between px-6 sticky top-0 z-40">
      {/* Search */}
      <div className="flex-1 max-w-xl">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search concepts, courses, or skills..."
            className="w-full bg-eduverse-surface border border-eduverse-border rounded-lg pl-10 pr-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-eduverse-primary transition-colors"
          />
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4 ml-6">
        {/* Streak */}
        <div className="flex items-center gap-1.5 bg-orange-500/10 border border-orange-500/20 px-3 py-1.5 rounded-lg">
          <Flame className="w-4 h-4 text-orange-500" />
          <span className="text-sm font-semibold text-orange-400">12 Days</span>
        </div>

        {/* XP */}
        <div className="flex items-center gap-1.5 bg-eduverse-primary/10 border border-eduverse-primary/20 px-3 py-1.5 rounded-lg">
          <Zap className="w-4 h-4 text-eduverse-primary" />
          <span className="text-sm font-semibold text-eduverse-primary">2,450 XP</span>
        </div>

        {/* Notifications */}
        <button className="relative p-2 rounded-lg hover:bg-eduverse-surface text-slate-400 hover:text-white transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-eduverse-accent rounded-full" />
        </button>

        {/* Avatar */}
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-eduverse-primary to-eduverse-secondary flex items-center justify-center text-sm font-bold">
          AS
        </div>
      </div>
    </header>
  )
}


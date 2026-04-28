import { useState } from 'react'
import { Sparkles, Save, Copy, Check } from 'lucide-react'
import Button from '../common/Button'

const mockSummary = `# useEffect Deep Dive - Summary

## Key Concepts
- **useEffect** is a React Hook that lets you synchronize a component with an external system
- It runs AFTER rendering is committed to the screen

## Syntax
\`\`\`javascript
useEffect(setup, dependencies?)
\`\`\`

## The Dependency Array
- **No array**: Runs after every render
- **Empty []**: Runs once after initial render (componentDidMount)
- **[count]**: Runs when 'count' changes

## Cleanup Function
- Returned function runs before the effect re-runs
- Prevents memory leaks from subscriptions, timers, or event listeners

## Common Pitfalls
1. Forgetting to include dependencies
2. Infinite loops from mutable objects
3. Stale closures in async operations

## Best Practices
- Keep effects focused on a single concern
- Use multiple useEffect hooks if needed
- Always clean up subscriptions and timers`

export default function AutoNotes() {
  const [summary, setSummary] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [saved, setSaved] = useState(false)
  const [copied, setCopied] = useState(false)

  const generateSummary = () => {
    setIsGenerating(true)
    setTimeout(() => {
      setSummary(mockSummary)
      setIsGenerating(false)
    }, 2000)
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(summary)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="bg-eduverse-surface border border-eduverse-border rounded-xl flex flex-col h-[500px]">
      {/* Header */}
      <div className="p-3 border-b border-eduverse-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-eduverse-accent" />
          <span className="text-sm font-semibold text-white">Auto Notes</span>
        </div>
        {summary && (
          <div className="flex gap-2">
            <button onClick={handleCopy} className="p-1.5 hover:bg-eduverse-dark rounded-lg transition-colors text-slate-400 hover:text-white">
              {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
            </button>
            <button onClick={handleSave} className="p-1.5 hover:bg-eduverse-dark rounded-lg transition-colors text-slate-400 hover:text-white">
              <Save className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {!summary ? (
          <div className="h-full flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 rounded-full bg-eduverse-accent/10 flex items-center justify-center mb-4">
              <Sparkles className="w-8 h-8 text-eduverse-accent" />
            </div>
            <h3 className="text-white font-semibold mb-2">Generate Video Summary</h3>
            <p className="text-sm text-slate-400 mb-4 max-w-xs">
              Let AI create structured notes from the video content you just watched.
            </p>
            <Button 
              variant="accent" 
              onClick={generateSummary}
              disabled={isGenerating}
              icon={Sparkles}
            >
              {isGenerating ? 'Generating...' : 'Generate Notes'}
            </Button>
          </div>
        ) : (
          <div className="prose prose-invert prose-sm max-w-none">
            <pre className="whitespace-pre-wrap font-sans text-sm text-slate-300 leading-relaxed">
              {summary}
            </pre>
          </div>
        )}
      </div>

      {saved && (
        <div className="p-2 bg-green-500/10 border-t border-green-500/20 text-center">
          <span className="text-xs text-green-400">Saved to your notebook!</span>
        </div>
      )}
    </div>
  )
}


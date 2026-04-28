import { useState, useRef, useEffect } from 'react'
import { Send, Bot, User, Shield } from 'lucide-react'

const mockResponses = [
  "Think of useEffect like a helpful assistant that watches for changes and does something when they happen. It runs after React updates the screen!",
  "The dependency array tells React WHEN to run the effect. Empty array [] means 'run once when component mounts'. Including [count] means 'run when count changes'.",
  "The cleanup function in useEffect is like turning off lights when you leave a room. It prevents memory leaks by cleaning up subscriptions or timers.",
]

export default function AIChat() {
  const [messages, setMessages] = useState([
    { role: 'system', content: 'I am your AI Mentor. I can only answer based on the current video content to ensure academic integrity.' }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage = { role: 'user', content: input }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const randomResponse = mockResponses[Math.floor(Math.random() * mockResponses.length)]
      setMessages(prev => [...prev, { role: 'assistant', content: randomResponse }])
      setIsTyping(false)
    }, 1500)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="bg-eduverse-surface border border-eduverse-border rounded-xl flex flex-col h-[500px]">
      {/* Header */}
      <div className="p-3 border-b border-eduverse-border flex items-center gap-2">
        <Bot className="w-5 h-5 text-eduverse-primary" />
        <span className="text-sm font-semibold text-white">AI Mentor</span>
        <div className="ml-auto flex items-center gap-1 text-xs text-slate-500">
          <Shield className="w-3 h-3" />
          Video-locked
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex gap-2 ${msg.role === 'user' ? 'justify-end' : ''}`}>
            {msg.role !== 'user' && (
              <div className="w-6 h-6 rounded-full bg-eduverse-primary/20 flex items-center justify-center flex-shrink-0">
                {msg.role === 'system' ? <Shield className="w-3 h-3 text-eduverse-primary" /> : <Bot className="w-3 h-3 text-eduverse-primary" />}
              </div>
            )}
            <div className={`max-w-[80%] p-2.5 rounded-lg text-sm ${
              msg.role === 'user' 
                ? 'bg-eduverse-primary text-white' 
                : 'bg-eduverse-dark text-slate-300'
            }`}>
              {msg.content}
            </div>
            {msg.role === 'user' && (
              <div className="w-6 h-6 rounded-full bg-eduverse-secondary/20 flex items-center justify-center flex-shrink-0">
                <User className="w-3 h-3 text-eduverse-secondary" />
              </div>
            )}
          </div>
        ))}
        {isTyping && (
          <div className="flex gap-2">
            <div className="w-6 h-6 rounded-full bg-eduverse-primary/20 flex items-center justify-center">
              <Bot className="w-3 h-3 text-eduverse-primary animate-pulse" />
            </div>
            <div className="bg-eduverse-dark p-2.5 rounded-lg">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-3 border-t border-eduverse-border">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask anything about this video..."
            className="w-full bg-eduverse-dark border border-eduverse-border rounded-lg pl-4 pr-10 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-eduverse-primary"
          />
          <button
            onClick={handleSend}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-eduverse-primary hover:text-eduverse-secondary transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        <p className="text-[10px] text-slate-500 mt-1 text-center">
          Try: "Explain this concept like I'm 5"
        </p>
      </div>
    </div>
  )
}


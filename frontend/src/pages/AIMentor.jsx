import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Bot, Send, User, Sparkles, BookOpen, Code, HelpCircle, Zap } from 'lucide-react'
import Card from '../components/common/Card'
import Button from '../components/common/Button'
import { sendChatMessage, getChatSessions } from '../api'

const quickPrompts = [
  { icon: HelpCircle, label: 'Explain like I\'m 5', prompt: 'Explain this concept like I\'m 5 years old' },
  { icon: Code, label: 'Code Review', prompt: 'Can you review my code for best practices?' },
  { icon: BookOpen, label: 'Study Plan', prompt: 'Create a study plan for this topic' },
  { icon: Sparkles, label: 'Quiz Me', prompt: 'Generate a quick quiz to test my understanding' },
]

export default function AIMentor() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hello! I\'m your AI Mentor. I can help you with any learning-related questions, explain concepts, review code, or create study plans. What would you like to learn today?' }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [sessionId, setSessionId] = useState(null)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    getChatSessions()
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          const latest = data[0]
          setSessionId(latest.id)
          if (latest.messages) {
            setMessages(latest.messages.map(m => ({
              role: m.role,
              content: m.content,
            })))
          }
        }
      })
      .catch(() => {
        // use default welcome message
      })
  }, [])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async (text = input) => {
    if (!text.trim()) return

    const userMessage = { role: 'user', content: text }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    try {
      const response = await sendChatMessage({
        session_id: sessionId,
        content: text,
      })

      if (response && response.messages) {
        const lastMsg = response.messages[response.messages.length - 1]
        if (lastMsg && lastMsg.role === 'assistant') {
          setMessages(prev => [...prev, { role: 'assistant', content: lastMsg.content }])
        }
      } else {
        setMessages(prev => [...prev, { role: 'assistant', content: 'I received your message. How else can I help?' }])
      }

      if (response && response.id && !sessionId) {
        setSessionId(response.id)
      }
    } catch (err) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, I had trouble connecting. Please try again.' }])
    } finally {
      setIsTyping(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-6 h-[calc(100vh-140px)] flex flex-col"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Bot className="w-6 h-6 text-eduverse-accent" />
            AI Mentor
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Your personal tutor available 24/7
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-eduverse-accent animate-pulse" />
          <span className="text-xs text-eduverse-accent">Online</span>
        </div>
      </div>

      {/* Quick Prompts */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {quickPrompts.map((prompt) => {
          const Icon = prompt.icon
          return (
            <button
              key={prompt.label}
              onClick={() => handleSend(prompt.prompt)}
              className="flex items-center gap-2 p-3 bg-eduverse-surface border border-eduverse-border rounded-lg hover:border-eduverse-accent/50 hover:bg-eduverse-accent/5 transition-all text-left"
            >
              <Icon className="w-4 h-4 text-eduverse-accent flex-shrink-0" />
              <span className="text-xs text-slate-300">{prompt.label}</span>
            </button>
          )
        })}
      </div>

      {/* Chat Area */}
      <Card className="flex-1 flex flex-col overflow-hidden">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}>
              {msg.role === 'assistant' && (
                <div className="w-8 h-8 rounded-full bg-eduverse-accent/20 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4 text-eduverse-accent" />
                </div>
              )}
              <div className={`max-w-[70%] p-3 rounded-xl text-sm ${
                msg.role === 'user'
                  ? 'bg-eduverse-primary text-white'
                  : 'bg-eduverse-dark text-slate-300'
              }`}>
                {msg.content}
              </div>
              {msg.role === 'user' && (
                <div className="w-8 h-8 rounded-full bg-eduverse-primary/20 flex items-center justify-center flex-shrink-0">
                  <User className="w-4 h-4 text-eduverse-primary" />
                </div>
              )}
            </div>
          ))}
          {isTyping && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-eduverse-accent/20 flex items-center justify-center">
                <Bot className="w-4 h-4 text-eduverse-accent animate-pulse" />
              </div>
              <div className="bg-eduverse-dark p-3 rounded-xl">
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
        <div className="p-4 border-t border-eduverse-border">
          <div className="relative">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask your AI Mentor anything..."
              rows={2}
              className="w-full bg-eduverse-dark border border-eduverse-border rounded-lg pl-4 pr-12 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-eduverse-accent resize-none"
            />
            <button
              onClick={() => handleSend()}
              className="absolute right-3 bottom-3 p-2 bg-eduverse-accent hover:bg-eduverse-accent/90 rounded-lg text-white transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
          <p className="text-[10px] text-slate-600 mt-2 text-center">
            AI responses are generated for educational purposes. Always verify critical information.
          </p>
        </div>
      </Card>
    </motion.div>
  )
}


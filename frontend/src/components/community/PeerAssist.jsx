import { useState } from 'react'
import { MessageSquare, ThumbsUp, CheckCircle, Clock, Tag } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import Card from '../common/Card'
import Button from '../common/Button'

const forumPosts = [
  {
    id: 1,
    title: 'How to handle useEffect cleanup in React?',
    author: 'Sarah L.',
    avatar: 'SL',
    timeAgo: '2 hours ago',
    replies: 8,
    upvotes: 24,
    isAnswered: true,
    tags: ['React', 'Hooks'],
    preview: 'I\'m having trouble understanding when and how to use cleanup functions in useEffect...',
  },
  {
    id: 2,
    title: 'Best practices for REST API design with Node.js',
    author: 'Mike J.',
    avatar: 'MJ',
    timeAgo: '5 hours ago',
    replies: 12,
    upvotes: 18,
    isAnswered: false,
    tags: ['Node.js', 'API'],
    preview: 'What are the industry standards for designing scalable REST APIs using Express...',
  },
  {
    id: 3,
    title: 'Understanding blockchain consensus mechanisms',
    author: 'Alex N.',
    avatar: 'AN',
    timeAgo: '1 day ago',
    replies: 5,
    upvotes: 31,
    isAnswered: true,
    tags: ['Web3', 'Blockchain'],
    preview: 'Can someone explain the difference between Proof of Work and Proof of Stake in simple terms...',
  },
  {
    id: 4,
    title: 'Python list comprehension vs map() performance',
    author: 'Priya P.',
    avatar: 'PP',
    timeAgo: '2 days ago',
    replies: 15,
    upvotes: 42,
    isAnswered: true,
    tags: ['Python', 'Performance'],
    preview: 'I\'ve been wondering which approach is more efficient for large datasets...',
  },
]

export default function PeerAssist() {
  const [posts, setPosts] = useState(forumPosts)
  const [expandedPost, setExpandedPost] = useState(null)

  const handleUpvote = (postId) => {
    setPosts(posts.map(post => 
      post.id === postId ? { ...post, upvotes: post.upvotes + 1 } : post
    ))
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-eduverse-primary" />
          <h3 className="font-semibold text-white">Peer Assist</h3>
        </div>
        <Button variant="primary" size="sm" icon={MessageSquare}>
          Ask Question
        </Button>
      </div>

      <div className="space-y-3">
        {posts.map((post, index) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card className="cursor-pointer" onClick={() => setExpandedPost(expandedPost === post.id ? null : post.id)}>
              <div className="flex gap-3">
                {/* Upvote */}
                <div className="flex flex-col items-center gap-1 pt-1">
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleUpvote(post.id) }}
                    className="p-1 hover:bg-eduverse-dark rounded transition-colors"
                  >
                    <ThumbsUp className="w-4 h-4 text-slate-400 hover:text-eduverse-primary" />
                  </button>
                  <span className="text-xs font-semibold text-white">{post.upvotes}</span>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-sm font-semibold text-white">{post.title}</h4>
                    {post.isAnswered && (
                      <span className="flex items-center gap-1 text-[10px] bg-green-500/10 text-green-400 px-2 py-0.5 rounded-full border border-green-500/20">
                        <CheckCircle className="w-3 h-3" />
                        Answered
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-400 mb-2">{post.preview}</p>

                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5">
                      <div className="w-5 h-5 rounded-full bg-eduverse-primary/20 flex items-center justify-center text-[10px] text-eduverse-primary font-bold">
                        {post.avatar}
                      </div>
                      <span className="text-xs text-slate-400">{post.author}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-slate-500">
                      <Clock className="w-3 h-3" />
                      {post.timeAgo}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-slate-500">
                      <MessageSquare className="w-3 h-3" />
                      {post.replies} replies
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex gap-1 mt-2">
                    {post.tags.map(tag => (
                      <span key={tag} className="text-[10px] bg-eduverse-dark text-slate-400 px-2 py-0.5 rounded-full border border-eduverse-border">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Expanded Content */}
              <AnimatePresence>
                {expandedPost === post.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="mt-3 pt-3 border-t border-eduverse-border"
                  >
                    <p className="text-sm text-slate-300 mb-3">
                      This is where the full question and answers would be displayed. 
                      Students can reply, upvote helpful answers, and earn Community Tokens.
                    </p>
                    <div className="flex gap-2">
                      <Button variant="secondary" size="sm" icon={MessageSquare}>
                        Reply
                      </Button>
                      <Button variant="ghost" size="sm" icon={Tag}>
                        Follow
                      </Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  )
}


import { useState, useEffect } from 'react'
import { Award, ExternalLink, Share2, Shield } from 'lucide-react'
import { motion } from 'framer-motion'
import Card from '../common/Card'
import { getCredentials } from '../../api'

const defaultCredentials = [
  {
    id: 1,
    title: 'Full-Stack Web Development',
    issuer: 'EduVerse Academy',
    date: '2024-02-15',
    credential_type: 'SBT',
    image: '🏆',
    verified: true,
    token_id: 'SBT-2024-001',
    color_from: 'from-purple-500',
    color_to: 'to-indigo-600',
  },
  {
    id: 2,
    title: 'JavaScript Mastery',
    issuer: 'EduVerse Academy',
    date: '2024-01-20',
    credential_type: 'NFT',
    image: '⚡',
    verified: true,
    token_id: 'NFT-2024-042',
    color_from: 'from-yellow-500',
    color_to: 'to-orange-600',
  },
  {
    id: 3,
    title: 'React Advanced Patterns',
    issuer: 'EduVerse Academy',
    date: '2024-03-01',
    credential_type: 'SBT',
    image: '⚛️',
    verified: true,
    token_id: 'SBT-2024-089',
    color_from: 'from-blue-500',
    color_to: 'to-cyan-600',
  },
  {
    id: 4,
    title: 'Blockchain Fundamentals',
    issuer: 'Web3 Institute',
    date: '2023-12-10',
    credential_type: 'NFT',
    image: '⛓️',
    verified: true,
    token_id: 'NFT-2023-156',
    color_from: 'from-emerald-500',
    color_to: 'to-teal-600',
  },
  {
    id: 5,
    title: 'AI Ethics Certification',
    issuer: 'AI Institute',
    date: '2024-02-28',
    credential_type: 'SBT',
    image: '🤖',
    verified: false,
    token_id: 'SBT-2024-102',
    color_from: 'from-pink-500',
    color_to: 'to-rose-600',
  },
]

export default function CredentialGallery() {
  const [credentials, setCredentials] = useState(defaultCredentials)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getCredentials()
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setCredentials(data)
        }
      })
      .catch(() => {
        // fallback to default data
      })
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return <div className="text-slate-400 text-sm">Loading credentials...</div>
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-mastery-gold" />
          <h3 className="font-semibold text-white">Credential Gallery</h3>
        </div>
        <span className="text-xs text-slate-400">{credentials.length} credentials</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {credentials.map((cred, index) => (
          <motion.div
            key={cred.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="overflow-hidden group">
              {/* Certificate Art */}
              <div className={`h-32 bg-gradient-to-br ${cred.color_from || 'from-purple-500'} ${cred.color_to || 'to-indigo-600'} flex items-center justify-center text-6xl relative`}>
                <span className="relative z-10">{cred.image}</span>
                <div className="absolute inset-0 bg-black/10" />
                <div className="absolute top-2 right-2">
                  <span className={`text-[10px] px-2 py-1 rounded-full border ${
                    (cred.credential_type || cred.credentialType) === 'SBT'
                      ? 'bg-white/20 border-white/30 text-white'
                      : 'bg-yellow-400/20 border-yellow-400/30 text-yellow-300'
                  }`}>
                    {cred.credential_type || cred.credentialType}
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="p-4">
                <h4 className="font-semibold text-white text-sm mb-1">{cred.title}</h4>
                <p className="text-xs text-slate-400 mb-2">{cred.issuer}</p>
                <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                  <span>{cred.date}</span>
                  <div className="flex items-center gap-1">
                    <Shield className="w-3 h-3 text-green-400" />
                    {cred.verified ? 'Verified' : 'Pending'}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <button className="flex-1 flex items-center justify-center gap-1 px-3 py-1.5 bg-eduverse-dark hover:bg-eduverse-border rounded-lg text-xs text-slate-300 hover:text-white transition-colors">
                    <ExternalLink className="w-3 h-3" />
                    Verify
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-1 px-3 py-1.5 bg-eduverse-dark hover:bg-eduverse-border rounded-lg text-xs text-slate-300 hover:text-white transition-colors">
                    <Share2 className="w-3 h-3" />
                    Share
                  </button>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  )
}


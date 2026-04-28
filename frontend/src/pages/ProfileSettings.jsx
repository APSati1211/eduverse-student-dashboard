import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { UserCog, Camera, Mail, GraduationCap, Calendar, MapPin } from 'lucide-react'
import LearningPreferences from '../components/profile/LearningPreferences'
import AccountSecurity from '../components/profile/AccountSecurity'
import Card from '../components/common/Card'
import Button from '../components/common/Button'
import { getProfile, updateProfile, getLearningPreferences } from '../api'

export default function ProfileSettings() {
  const [profile, setProfile] = useState({
    name: 'Ankur Sati',
    email: 'ankur@eduverse.io',
    bio: 'Full-stack developer passionate about Web3 and AI. Currently mastering React and blockchain development.',
    institution: 'EduVerse Academy',
    location: 'San Francisco, CA',
    joined: 'January 2024',
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    Promise.all([
      getProfile().catch(() => null),
      getLearningPreferences().catch(() => null),
    ])
      .then(([profileData, prefData]) => {
        if (profileData) {
          setProfile({
            name: profileData.name || profileData.first_name || profileData.username || 'Student',
            email: profileData.email || '',
            bio: profileData.bio || '',
            institution: profileData.institution || 'EduVerse Academy',
            location: profileData.location || 'San Francisco, CA',
            joined: profileData.joined_date || profileData.joinedDate || 'January 2024',
          })
        }
      })
      .finally(() => setLoading(false))
  }, [])

  const handleSave = async () => {
    setSaving(true)
    try {
      await updateProfile({
        name: profile.name,
        email: profile.email,
        bio: profile.bio,
        institution: profile.institution,
        location: profile.location,
      })
    } catch (err) {
      console.error('Failed to save profile:', err)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="space-y-6"
      >
        <div className="text-slate-400 text-sm">Loading profile...</div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <UserCog className="w-6 h-6 text-eduverse-primary" />
          Profile & Settings
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Manage your account, preferences, and security
        </p>
      </div>

      {/* Profile Card */}
      <Card>
        <div className="flex flex-col sm:flex-row items-start gap-6">
          {/* Avatar */}
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-eduverse-primary to-eduverse-secondary flex items-center justify-center text-3xl font-bold text-white">
              {(profile.name || 'YO').split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
            </div>
            <button className="absolute bottom-0 right-0 p-2 bg-eduverse-dark border border-eduverse-border rounded-full hover:bg-eduverse-surface transition-colors">
              <Camera className="w-4 h-4 text-slate-400" />
            </button>
          </div>

          {/* Info */}
          <div className="flex-1 space-y-4 w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Display Name</label>
                <input
                  type="text"
                  value={profile.name}
                  onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full bg-eduverse-dark border border-eduverse-border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-eduverse-primary"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Email</label>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-slate-500" />
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile(prev => ({ ...prev, email: e.target.value }))}
                    className="flex-1 bg-eduverse-dark border border-eduverse-border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-eduverse-primary"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="text-xs text-slate-400 mb-1 block">Bio</label>
              <textarea
                value={profile.bio}
                onChange={(e) => setProfile(prev => ({ ...prev, bio: e.target.value }))}
                rows={2}
                className="w-full bg-eduverse-dark border border-eduverse-border rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-eduverse-primary resize-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <GraduationCap className="w-4 h-4" />
                {profile.institution}
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <MapPin className="w-4 h-4" />
                {profile.location}
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <Calendar className="w-4 h-4" />
                Joined {profile.joined}
              </div>
            </div>

            <div className="flex justify-end">
              <Button variant="primary" size="sm" onClick={handleSave} disabled={saving}>
                {saving ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Settings Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <LearningPreferences />
        <AccountSecurity />
      </div>
    </motion.div>
  )
}


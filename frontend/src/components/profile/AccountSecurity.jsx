import { useState } from 'react'
import { Shield, Lock, Key, Smartphone, Eye, EyeOff, CheckCircle } from 'lucide-react'
import Card from '../common/Card'
import Button from '../common/Button'

export default function AccountSecurity() {
  const [showPassword, setShowPassword] = useState(false)
  const [twoFAEnabled, setTwoFAEnabled] = useState(true)
  const [passwordForm, setPasswordForm] = useState({
    current: '',
    new: '',
    confirm: '',
  })
  const [saved, setSaved] = useState(false)

  const handlePasswordChange = (e) => {
    setPasswordForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    setSaved(false)
  }

  const savePassword = () => {
    if (passwordForm.new !== passwordForm.confirm) {
      alert('Passwords do not match!')
      return
    }
    setSaved(true)
    setPasswordForm({ current: '', new: '', confirm: '' })
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Shield className="w-5 h-5 text-green-400" />
        <h3 className="font-semibold text-white">Account Security</h3>
      </div>

      {/* Password Change */}
      <Card>
        <div className="flex items-center gap-2 mb-4">
          <Lock className="w-4 h-4 text-eduverse-primary" />
          <h4 className="text-sm font-semibold text-white">Change Password</h4>
        </div>

        <div className="space-y-3">
          <div>
            <label className="text-xs text-slate-400 mb-1 block">Current Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                name="current"
                value={passwordForm.current}
                onChange={handlePasswordChange}
                className="w-full bg-eduverse-dark border border-eduverse-border rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-eduverse-primary pr-10"
                placeholder="Enter current password"
              />
              <button
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div>
            <label className="text-xs text-slate-400 mb-1 block">New Password</label>
            <input
              type="password"
              name="new"
              value={passwordForm.new}
              onChange={handlePasswordChange}
              className="w-full bg-eduverse-dark border border-eduverse-border rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-eduverse-primary"
              placeholder="Enter new password"
            />
          </div>

          <div>
            <label className="text-xs text-slate-400 mb-1 block">Confirm New Password</label>
            <input
              type="password"
              name="confirm"
              value={passwordForm.confirm}
              onChange={handlePasswordChange}
              className="w-full bg-eduverse-dark border border-eduverse-border rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-eduverse-primary"
              placeholder="Confirm new password"
            />
          </div>

          <Button variant="primary" size="sm" onClick={savePassword} icon={saved ? CheckCircle : Lock}>
            {saved ? 'Password Updated!' : 'Update Password'}
          </Button>
        </div>
      </Card>

      {/* 2FA */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Smartphone className="w-4 h-4 text-eduverse-primary" />
            <h4 className="text-sm font-semibold text-white">Two-Factor Authentication</h4>
          </div>
          <button
            onClick={() => setTwoFAEnabled(!twoFAEnabled)}
            className={`relative w-12 h-6 rounded-full transition-colors ${
              twoFAEnabled ? 'bg-green-500' : 'bg-slate-700'
            }`}
          >
            <div
              className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-transform ${
                twoFAEnabled ? 'translate-x-6' : 'translate-x-0.5'
              }`}
            />
          </button>
        </div>

        <div className="flex items-center gap-2 p-3 bg-green-500/5 border border-green-500/20 rounded-lg">
          <CheckCircle className="w-4 h-4 text-green-400" />
          <div>
            <p className="text-sm text-green-400">
              {twoFAEnabled ? '2FA is enabled' : '2FA is disabled'}
            </p>
            <p className="text-xs text-slate-400">
              {twoFAEnabled 
                ? 'Your account is protected with an authenticator app.' 
                : 'Enable 2FA for additional security.'}
            </p>
          </div>
        </div>
      </Card>

      {/* API Keys */}
      <Card>
        <div className="flex items-center gap-2 mb-4">
          <Key className="w-4 h-4 text-eduverse-primary" />
          <h4 className="text-sm font-semibold text-white">API Keys</h4>
        </div>
        <div className="p-3 bg-eduverse-dark rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-slate-400">Learning API Key</span>
            <Button variant="ghost" size="sm">Regenerate</Button>
          </div>
          <code className="text-xs text-slate-500 font-mono">ev_live_••••••••••••••••••••••••</code>
        </div>
      </Card>
    </div>
  )
}


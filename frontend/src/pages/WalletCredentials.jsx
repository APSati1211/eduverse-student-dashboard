import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Wallet, Shield, ExternalLink } from 'lucide-react'
import WalletConnect from '../components/wallet/WalletConnect'
import CredentialGallery from '../components/wallet/CredentialGallery'
import SkillPassport from '../components/wallet/SkillPassport'
import Card from '../components/common/Card'
import { getWallet, getCredentials } from '../api'

export default function WalletCredentials() {
  const [walletData, setWalletData] = useState({
    edu_balance: 1250,
    connected: true,
    address: '0x71C...9A3F',
    network: 'Polygon Mainnet',
  })
  const [credentialsCount, setCredentialsCount] = useState(5)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      getWallet().catch(() => null),
      getCredentials().catch(() => null),
    ])
      .then(([wallet, creds]) => {
        if (wallet) setWalletData(wallet)
        if (Array.isArray(creds)) setCredentialsCount(creds.length)
      })
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="space-y-6"
      >
        <div className="text-slate-400 text-sm">Loading wallet...</div>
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
          <Wallet className="w-6 h-6 text-eduverse-secondary" />
          Wallet & Credentials
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Your portable, sovereign identity and verifiable credentials
        </p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-mastery-gold/10 rounded-lg">
              <Shield className="w-5 h-5 text-mastery-gold" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{credentialsCount}</p>
              <p className="text-xs text-slate-400">Credentials Owned</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-eduverse-primary/10 rounded-lg">
              <Wallet className="w-5 h-5 text-eduverse-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{walletData.edu_balance || walletData.eduBalance}</p>
              <p className="text-xs text-slate-400">EDU Tokens</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-500/10 rounded-lg">
              <ExternalLink className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{walletData.network || 'Polygon'}</p>
              <p className="text-xs text-slate-400">Network</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          <WalletConnect />
          <SkillPassport />
        </div>

        {/* Right Content */}
        <div className="lg:col-span-2">
          <CredentialGallery />
        </div>
      </div>
    </motion.div>
  )
}


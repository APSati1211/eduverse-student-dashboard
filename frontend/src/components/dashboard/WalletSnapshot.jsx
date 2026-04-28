import { useState, useEffect } from 'react'
import { Wallet, Award, ExternalLink } from 'lucide-react'
import Card from '../common/Card'
import Button from '../common/Button'
import { getWallet } from '../../api'

const defaultWallet = {
  edu_balance: 1250,
  connected: true,
  address: '0x71C...9A3F',
  network: 'Polygon Mainnet',
}

export default function WalletSnapshot() {
  const [walletData, setWalletData] = useState(defaultWallet)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getWallet()
      .then(data => {
        if (data) setWalletData(data)
      })
      .catch(() => {
        // fallback to default data
      })
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return <Card><div className="text-slate-400 text-sm">Loading wallet...</div></Card>
  }

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-eduverse-secondary/10 rounded-lg">
            <Wallet className="w-5 h-5 text-eduverse-secondary" />
          </div>
          <div>
            <h3 className="font-semibold text-white">Wallet</h3>
            <p className="text-xs text-slate-400">Web3 Trust Center</p>
          </div>
        </div>
        <span className={`text-xs px-2 py-1 rounded-full border ${
          walletData.connected
            ? 'bg-green-500/10 text-green-400 border-green-500/20'
            : 'bg-red-500/10 text-red-400 border-red-500/20'
        }`}>
          {walletData.connected ? 'Connected' : 'Disconnected'}
        </span>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between p-3 bg-eduverse-dark rounded-lg">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-mastery-gold" />
            <span className="text-sm text-slate-300">EDU Balance</span>
          </div>
          <span className="text-lg font-bold text-white">{walletData.edu_balance || walletData.eduBalance}</span>
        </div>

        <div className="flex items-center justify-between p-3 bg-eduverse-dark rounded-lg">
          <span className="text-sm text-slate-300">Wallet Address</span>
          <span className="text-xs font-mono text-slate-400">
            {walletData.address ? walletData.address.slice(0, 6) + '...' + walletData.address.slice(-4) : 'Not connected'}
          </span>
        </div>

        <div className="flex items-center justify-between p-3 bg-eduverse-dark rounded-lg">
          <span className="text-sm text-slate-300">Network</span>
          <span className="text-xs text-eduverse-primary">{walletData.network || 'Unknown'}</span>
        </div>
      </div>

      <Button variant="outline" size="sm" className="w-full mt-4" icon={ExternalLink}>
        Open Wallet
      </Button>
    </Card>
  )
}


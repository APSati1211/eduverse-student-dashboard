import { useState } from 'react'
import { Wallet, ExternalLink, CheckCircle } from 'lucide-react'
import Card from '../common/Card'
import Button from '../common/Button'

export default function WalletConnect() {
  const [connected, setConnected] = useState(true)
  const [address, setAddress] = useState('0x71C7A8B2E9D3F5A6B1C4E8D0F2A9B3C7D1E5F8A4B6C9D2E5F7A1B3C6D9E2F5A7B9C')
  const [balance, setBalance] = useState('1,250')

  const connectWallet = () => {
    setConnected(true)
    setAddress('0x71C7A8B2E9D3F5A6B1C4E8D0F2A9B3C7D1E5F8A4B6C9D2E5F7A1B3C6D9E2F5A7B9C')
  }

  const disconnectWallet = () => {
    setConnected(false)
    setAddress('')
  }

  return (
    <Card>
      <div className="flex items-center gap-2 mb-4">
        <Wallet className="w-5 h-5 text-eduverse-secondary" />
        <h3 className="font-semibold text-white">Wallet Connection</h3>
      </div>

      {!connected ? (
        <div className="text-center py-6">
          <div className="w-16 h-16 rounded-full bg-eduverse-secondary/10 flex items-center justify-center mx-auto mb-4">
            <Wallet className="w-8 h-8 text-eduverse-secondary" />
          </div>
          <h4 className="text-white font-semibold mb-2">Connect Your Wallet</h4>
          <p className="text-sm text-slate-400 mb-4">Link your Web3 wallet to manage credentials</p>
          <Button variant="secondary" onClick={connectWallet} icon={Wallet}>
            Connect MetaMask
          </Button>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-green-500/5 border border-green-500/20 rounded-lg">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-400" />
              <span className="text-sm text-green-400">Connected</span>
            </div>
            <span className="text-xs text-slate-500">Polygon Mainnet</span>
          </div>

          <div className="p-3 bg-eduverse-dark rounded-lg">
            <p className="text-xs text-slate-500 mb-1">Wallet Address</p>
            <div className="flex items-center gap-2">
              <code className="text-sm text-white font-mono">{address.slice(0, 6)}...{address.slice(-4)}</code>
              <button className="text-slate-400 hover:text-white">
                <ExternalLink className="w-3 h-3" />
              </button>
            </div>
          </div>

          <div className="p-3 bg-eduverse-dark rounded-lg">
            <p className="text-xs text-slate-500 mb-1">EDU Token Balance</p>
            <p className="text-lg font-bold text-white">{balance} EDU</p>
          </div>

          <Button variant="ghost" size="sm" className="w-full" onClick={disconnectWallet}>
            Disconnect Wallet
          </Button>
        </div>
      )}
    </Card>
  )
}


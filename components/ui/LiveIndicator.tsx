// components/LiveIndicator.tsx
import { useState, useEffect } from 'react'
import { Circle, Wifi, WifiOff, RefreshCw } from 'lucide-react'

interface LiveIndicatorProps {
  isUpdating: boolean
  connectionStatus: 'connected' | 'disconnected' | 'reconnecting'
  lastUpdated: string
}

export function LiveIndicator({ isUpdating, connectionStatus, lastUpdated }: LiveIndicatorProps) {
  const [pulse, setPulse] = useState(false)

  useEffect(() => {
    if (isUpdating) {
      setPulse(true)
      const timer = setTimeout(() => setPulse(false), 1000)
      return () => clearTimeout(timer)
    }
  }, [isUpdating])

  const getStatusColor = () => {
    switch (connectionStatus) {
      case 'connected': return 'text-green-500'
      case 'reconnecting': return 'text-yellow-500'
      case 'disconnected': return 'text-red-500'
    }
  }

  return (
    <div className="flex items-center gap-2 px-3 py-2 bg-white rounded-lg border border-gray-200 shadow-sm">
      {/* Live Pulse Indicator */}
      <div className="relative">
        <Circle className={`w-3 h-3 fill-current ${getStatusColor()} ${pulse ? 'animate-ping absolute' : ''}`} />
        <Circle className={`w-3 h-3 fill-current ${getStatusColor()}`} />
      </div>

      {/* Connection Status */}
      {connectionStatus === 'connected' && <Wifi className="w-4 h-4 text-green-500" />}
      {connectionStatus === 'disconnected' && <WifiOff className="w-4 h-4 text-red-500" />}
      {connectionStatus === 'reconnecting' && (
        <RefreshCw className="w-4 h-4 text-yellow-500 animate-spin" />
      )}

      {/* Status Text */}
      <div className="flex flex-col">
        <span className="text-xs font-semibold text-gray-900">
          {connectionStatus === 'connected' ? 'LIVE' : connectionStatus.toUpperCase()}
        </span>
        <span className="text-xs text-gray-500">
          {new Date(lastUpdated).toLocaleTimeString()}
        </span>
      </div>

      {/* Update Spinner */}
      {isUpdating && (
        <RefreshCw className="w-4 h-4 text-blue-500 animate-spin ml-auto" />
      )}
    </div>
  )
}

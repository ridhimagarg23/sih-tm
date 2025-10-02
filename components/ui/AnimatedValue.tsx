// components/AnimatedValue.tsx
import { useState, useEffect } from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'

interface AnimatedValueProps {
  value: number
  previousValue?: number
  label: string
  icon?: React.ReactNode
  format?: (value: number) => string
}

export function AnimatedValue({ 
  value, 
  previousValue, 
  label, 
  icon,
  format = (v) => v.toString() 
}: AnimatedValueProps) {
  const [isChanging, setIsChanging] = useState(false)
  const [trend, setTrend] = useState<'up' | 'down' | 'same'>('same')

  useEffect(() => {
    if (previousValue !== undefined && value !== previousValue) {
      setIsChanging(true)
      setTrend(value > previousValue ? 'up' : value < previousValue ? 'down' : 'same')
      
      const timer = setTimeout(() => setIsChanging(false), 2000)
      return () => clearTimeout(timer)
    }
  }, [value, previousValue])

  return (
    <div className={`relative transition-all duration-500 ${
      isChanging ? 'scale-105 bg-blue-50 border-blue-200' : 'bg-white'
    } rounded-lg border p-4`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-600">{label}</span>
        {icon}
      </div>
      
      <div className="flex items-center gap-2">
        <span className={`text-2xl font-bold transition-all duration-300 ${
          isChanging ? 'text-blue-600' : 'text-gray-900'
        }`}>
          {format(value)}
        </span>
        
        {/* Trend Indicator */}
        {isChanging && trend !== 'same' && (
          <div className={`flex items-center animate-bounce ${
            trend === 'up' ? 'text-green-500' : 'text-red-500'
          }`}>
            {trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
          </div>
        )}
      </div>
      
      {/* Flash Effect */}
      {isChanging && (
        <div className="absolute inset-0 bg-blue-200 rounded-lg opacity-20 animate-pulse"></div>
      )}
    </div>
  )
}

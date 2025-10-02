// contexts/DashboardContext.tsx
'use client'
import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

// Proper Types based on your traffic system
interface Intersection {
  id: string
  name: string
  location: string
  signalMode: 'AI Adaptive' | 'Manual'
  trafficDensity: number
  aiCameras: { active: number; total: number }
  rfidStatus: 'online' | 'offline'
  vehicleCount: number
  twoWheelerCount: number
  emergencyVehicles: number
  status: 'active' | 'inactive' | 'maintenance'
}

interface Camera {
  id: string
  name: string
  intersection: string
  aiDetection: "true" | "false"
  type: 'CCTV' | "PTZ"
  direction: "North" | 'South' | 'East' | 'West'
  location: string
  status: 'online' | 'offline' | 'maintenance'
  streamUrl: string
  detectionAccuracy: number
  currentDetections: {
    cars: number
    trucks: number
    buses: number
    bikes: number
    ambulance: number
  }
  lastActive: string
  signalQuality: 'excellent' | 'good' | 'poor'
}

interface Sensor {
  id: string
  name: string
  intersection: string
  status: 'online' | 'offline'
  signalStrength: number
  lastEmergency: string
  emergencyVehiclesDetected: number
  responseTime: string
}

interface LiveStats {
  vehicleCounts: {
    cars: number
    trucks: number
    buses: number
    bikes: number
    ambulance: number
  }
  systemStatus: 'optimal' | 'warning' | 'critical'
  activeEmergencies: number
  trafficFlow: {
    [key: string]: number
  }
  timestamp: string
}

interface DashboardData {
  intersections: Intersection[]
  cameras: Camera[]
  sensors: Sensor[]
  liveStats: LiveStats
  loaded: boolean
  error: string | null
  lastUpdated: string
  isUpdating: boolean
  connectionStatus: 'connected' | 'disconnected' | 'reconnecting'
}

interface DashboardContextType {
  data: DashboardData
  updateData: (section: keyof DashboardData, newData: any) => void
  refreshData: () => Promise<void>
  refreshLiveData: () => Promise<void>
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined)

interface DashboardProviderProps {
  children: ReactNode
}

export function DashboardProvider({ children }: DashboardProviderProps) {
  const [data, setData] = useState<DashboardData>({
    intersections: [],
    cameras: [],
    sensors: [],
    liveStats: {
      vehicleCounts: { cars: 0, trucks: 0, buses: 0, bikes: 0, ambulance : 0 },
      systemStatus: 'optimal',
      activeEmergencies: 0,
      trafficFlow: {},
      timestamp: new Date().toISOString()
    },
    loaded: false,
    error: null,
    lastUpdated: new Date().toISOString(),
    isUpdating: false,
    connectionStatus: 'disconnected'
  })

  useEffect(() => {
    loadInitialData()
    
    // Live data refresh every 5 seconds
    const liveInterval = setInterval(refreshLiveData, 5000)
    
    return () => clearInterval(liveInterval)
  }, [])

  const loadInitialData = async () => {
    try {
      // Real traffic management system data structure
      const trafficData: DashboardData = {
        intersections: [
          {
            id: "INT-CP-01",
            name: "CP Central",
            location: "Central Delhi Hub",
            signalMode: "AI Adaptive",
            trafficDensity: 85,
            aiCameras: { active: 4, total: 4 },
            rfidStatus: "online",
            vehicleCount: 142,
            twoWheelerCount: 89,
            emergencyVehicles: 2,
            status: "active"
          },
          {
            id: "INT-CP-02",
            name: "CP Central",
            location: "Central Delhi Hub",
            signalMode: "AI Adaptive",
            trafficDensity: 85,
            aiCameras: { active: 4, total: 4 },
            rfidStatus: "online",
            vehicleCount: 142,
            twoWheelerCount: 89,
            emergencyVehicles: 2,
            status: "active"
          },{
            id: "INT-CP-03",
            name: "CP Central",
            location: "Central Delhi Hub",
            signalMode: "AI Adaptive",
            trafficDensity: 85,
            aiCameras: { active: 4, total: 4 },
            rfidStatus: "online",
            vehicleCount: 142,
            twoWheelerCount: 89,
            emergencyVehicles: 2,
            status: "active"
          },{
            id: "INT-CP-04",
            name: "CP Central",
            location: "Central Delhi Hub",
            signalMode: "AI Adaptive",
            trafficDensity: 85,
            aiCameras: { active: 4, total: 4 },
            rfidStatus: "online",
            vehicleCount: 142,
            twoWheelerCount: 89,
            emergencyVehicles: 2,
            status: "active"
          },
          {
            id: "INT-AIIMS-05",
            name: "AIIMS DELHI Intersection", 
            location: "Hospital Emergency Zone",
            signalMode: "Manual",
            trafficDensity: 92,
            aiCameras: { active: 3, total: 3 },
            rfidStatus: "online",
            vehicleCount: 89,
            twoWheelerCount: 67,
            emergencyVehicles: 1,
            status: "active"
          },
          {
            id: "INT-RG-06",
            name: "Rajouri Garden",
            location: "West Delhi Commercial",
            signalMode: "Manual",
            trafficDensity: 67,
            aiCameras: { active: 2, total: 2 },
            rfidStatus: "online",
            vehicleCount: 76,
            twoWheelerCount: 45,
            emergencyVehicles: 0,
            status: "active"
          },
          {
            id: "INT-CC-07",
            name: "Chandni Chowk",
            location: "Old Delhi Heritage Area",
            signalMode: "AI Adaptive",
            trafficDensity: 78,
            aiCameras: { active: 2, total: 3 },
            rfidStatus: "offline",
            vehicleCount: 98,
            twoWheelerCount: 156,
            emergencyVehicles: 0,
            status: "active"
          }
        ],
        cameras: [
          {
            id: "CAM-CP-21",
            name: "Connaught Place North",
            intersection: "Connaught Place Central",
            location: "Central Delhi Hub",
            direction: "South",
            aiDetection: "true",
            type:"CCTV",
            status: "online",
            streamUrl: "",
            detectionAccuracy: 96.2,
            currentDetections: { cars: 45, trucks: 8, buses: 3, bikes: 67, ambulance: 43 },
            lastActive: new Date().toISOString(),
            signalQuality: "excellent"
          },
          {
            id: "CAM-AIIMS-52",
            name: "AIIMS Emergency Lane",
            intersection: "AIIMS Intersection",
            location: "Hospital Emergency Zone", 
            aiDetection: "true",
            status: "online",
            direction: "South",
            type:"CCTV",
            detectionAccuracy: 94.8,
            streamUrl: "",
            currentDetections: { cars: 32, trucks: 5, buses: 8, bikes: 43, ambulance: 43  },
            lastActive: new Date().toISOString(),
            signalQuality: "good"
          },
          {
            id: "CAM-CC-63",
            name: "Chandni Chowk Main",
            intersection: "Chandni Chowk",
            location: "Old Delhi Heritage Area",
            aiDetection: "true",
            status: "offline",
            type:"CCTV",
            direction: "East",
            streamUrl: "",
            detectionAccuracy: 90,
            currentDetections: { cars: 50, trucks: 780, buses: 0, bikes: 0, ambulance: 43  },
            lastActive: "2025-10-01T20:30:00Z",
            signalQuality: "poor"
          }
        ],
        sensors: [
          {
            id: "RFID-CP-211",
            name: "CP Emergency Sensor",
            intersection: "Connaught Place Central",
            status: "online",
            signalStrength: 85,
            lastEmergency: "2 hours ago",
            emergencyVehiclesDetected: 12,
            responseTime: "1.2s"
          },
          {
            id: "RFID-AIIMS-562",
            name: "AIIMS Emergency Sensor", 
            intersection: "AIIMS Intersection",
            status: "online",
            signalStrength: 91,
            lastEmergency: "45 minutes ago",
            emergencyVehiclesDetected: 8,
            responseTime: "0.9s"
          },
          {
            id: "RFID-RG-03",
            name: "Rajouri Garden Sensor",
            intersection: "Rajouri Garden",
            status: "online",
            signalStrength: 78  ,
            lastEmergency: "6 hours ago",
            emergencyVehiclesDetected: 3,
            responseTime: "1.5s"
          }
        ],
        liveStats: {
          vehicleCounts: { cars: 147, trucks: 89, buses: 156, bikes: 432, ambulance : 4 },
          systemStatus: "optimal",
          activeEmergencies: 0,
          trafficFlow: {
            connaught: 85,
            aiims: 92,
            rajouri: 67,
            chandni: 78
          },
          timestamp: new Date().toISOString()
        },
        loaded: true,
        error: null,
        lastUpdated: new Date().toISOString(),
        isUpdating: false,
        connectionStatus: 'connected'
      }

      setData(trafficData)
      console.log('✅ Traffic management data loaded')

    } catch (error) {
      console.error('❌ Data loading failed:', error)
      setData(prev => ({ 
        ...prev, 
        error: 'Failed to load traffic data', 
        loaded: true 
      }))
    }
  }

  const refreshLiveData = async () => {
  // Start updating indicator
  setData(prev => ({ ...prev, isUpdating: true }))
  
  try {
    // Simulate live traffic data changes
    const newLiveStats: LiveStats = {
      vehicleCounts: {
        cars: Math.floor(1200 + Math.random() * 97),
        trucks: Math.floor(80 + Math.random() * 14),
        buses: Math.floor(150 + Math.random() * 20),
        bikes: Math.floor(400 + Math.random() * 45),
        ambulance: Math.floor(40 + Math.random() * 18)
      },
      systemStatus: "optimal",
      activeEmergencies: Math.floor(Math.random() * 3),
      trafficFlow: {
        connaught: Math.floor(80 + Math.random() * 20),
        aiims: Math.floor(85 + Math.random() * 15),
        rajouri: Math.floor(60 + Math.random() * 20),
        chandni: Math.floor(70 + Math.random() * 20)
      },
      timestamp: new Date().toISOString()
    }

    // Update with new data and reset indicators
    setData(prev => ({ 
      ...prev, 
      liveStats: newLiveStats,
      lastUpdated: new Date().toISOString(),
      isUpdating: false,
      connectionStatus: 'connected'
    }))
    
  } catch (error) {
  console.error('❌ Data loading failed:', error)
  setData(prev => ({ 
    ...prev, 
    error: 'Failed to load traffic data', 
    loaded: true,
    // YE ADD KARO ↓
    lastUpdated: new Date().toISOString(),
    isUpdating: false,
    connectionStatus: 'disconnected'
  }))
}
}
  const refreshData = async () => {
    setData(prev => ({ ...prev, loaded: false }))
    await loadInitialData()
  }

  const updateData = (section: keyof DashboardData, newData: any) => {
    setData(prev => ({ ...prev, [section]: newData }))
  }

  const contextValue: DashboardContextType = {
    data,
    updateData,
    refreshData,
    refreshLiveData
  }

  return (
    <DashboardContext.Provider value={contextValue}>
      {children}
    </DashboardContext.Provider>
  )
}

export const useDashboard = () => {
  const context = useContext(DashboardContext)
  if (context === undefined) {
    throw new Error('useDashboard must be used within a DashboardProvider')
  }
  return context
}

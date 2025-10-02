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
  cameras: string[]
  rfidStatus: 'online' | 'offline'
  vehicles: number  // cars + trucks + buses
  bikes: number
  ambulances: number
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
    ambulances: number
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
//   lastEmergency: string
  emergencyVehiclesDetected: number //This will be ambulanceLogs.length
  responseTime: string
  ambulanceLogs: Array<{
    id: string
    timestamp: string
    vehicleId: string
    direction: string}>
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
              cameras: ["CAM-CP-01", "CAM-CP-02", "CAM-CP-03", "CAM-CP-04"],
              aiCameras: { active: 4, total: 4 },
              rfidStatus: "online",
              vehicles: 142,
              bikes: 89,
              ambulances: 2,
              status: "active",
              trafficDensity: 85
          },
          {
            id: "INT-CP-21",
              name: "Rajiv Chowk",
              location: "Central Delhi Hub",
              signalMode: "AI Adaptive",
              cameras: ["CAM-CP-11", "CAM-CP-12", "CAM-CP-13", "CAM-CP-14"],
              aiCameras: { active: 4, total: 4 },
              rfidStatus: "online",
              vehicles: 142,
              bikes: 29,
              ambulances: 1,
              status: "active",
              trafficDensity: 45
          },{
            id: "INT-CP-21",
              name: "Punjabi Bagh",
              location: "Central Delhi Hub",
              signalMode: "AI Adaptive",
              cameras: ["CAM-CP-21", "CAM-CP-22", "CAM-CP-23", "CAM-CP-24"],
              aiCameras: { active: 4, total: 4 },
              rfidStatus: "online",
              vehicles: 142,
              bikes: 29,
              ambulances: 1,
              status: "active",
              trafficDensity: 45
          },{
            id: "INT-CP-21",
              name: "Kashmere Gate",
              location: "Central Delhi Hub",
              signalMode: "AI Adaptive",
              cameras: ["CAM-CP-31", "CAM-CP-32", "CAM-CP-33", "CAM-CP-34"],
              aiCameras: { active: 4, total: 4 },
              rfidStatus: "online",
              vehicles: 142,
              bikes: 29,
              ambulances: 1,
              status: "active",
              trafficDensity: 45
          },
          {
            id: "INT-CP-21",
              name: "Model Town",
              location: "Central Delhi Hub",
              signalMode: "AI Adaptive",
              cameras: ["CAM-CP-41", "CAM-CP-42", "CAM-CP-43", "CAM-CP-44"],
              aiCameras: { active: 4, total: 4 },
              rfidStatus: "online",
              vehicles: 142,
              bikes: 29,
              ambulances: 1,
              status: "active",
              trafficDensity: 45
          },
          {
            id: "INT-CP-21",
              name: "Shalimar Bagh",
              location: "Central Delhi Hub",
              signalMode: "AI Adaptive",
              cameras: ["CAM-CP-51", "CAM-CP-52", "CAM-CP-53", "CAM-CP-54"],
              aiCameras: { active: 4, total: 4 },
              rfidStatus: "online",
              vehicles: 142,
              bikes: 29,
              ambulances: 1,
              status: "active",
              trafficDensity: 45
          },
          {
            id: "INT-CP-21",
              name: "Chandni Chowk",
              location: "Central Delhi Hub",
              signalMode: "AI Adaptive",
              cameras: ["CAM-CP-61", "CAM-CP-62", "CAM-CP-63", "CAM-CP-64"],
              aiCameras: { active: 4, total: 4 },
              rfidStatus: "online",
              vehicles: 142,
              bikes: 29,
              ambulances: 1,
              status: "active",
              trafficDensity: 45
          }
        ],
        cameras: [
          {
            id: "CAM-CP-01",
            name: "CP Central North Lane",
            intersection: "CP Central",
            location: "Central Delhi Hub",
            direction: "North",
            aiDetection: "true",
            type: "CCTV",
            status: "online",
            streamUrl: "",
            detectionAccuracy: 96.2,
            currentDetections: { 
            cars: 25, 
            trucks: 5, 
            buses: 2, 
            bikes: 20, 
            ambulances: 1 
            },
            lastActive: new Date().toISOString(),
            signalQuality: "excellent"
          },
          {
            id: "CAM-CP-02",
            name: "CP Central South Lane",
            intersection: "CP Central",
            location: "Central Delhi Hub",
            direction: "South",
            aiDetection: "true",
            type: "CCTV",
            status: "online",
            streamUrl: "",
            detectionAccuracy: 96.2,
            currentDetections: { 
            cars: 25, 
            trucks: 5, 
            buses: 2, 
            bikes: 20, 
            ambulances: 1 
            },
            lastActive: new Date().toISOString(),
            signalQuality: "excellent"
          },

          {
            id: "CAM-CP-03",
            name: "CP Central East Lane",
            intersection: "CP Central",
            location: "Central Delhi Hub",
            direction: "East",
            aiDetection: "true",
            type: "CCTV",
            status: "online",
            streamUrl: "",
            detectionAccuracy: 96.2,
            currentDetections: { 
            cars: 25, 
            trucks: 5, 
            buses: 2, 
            bikes: 20, 
            ambulances: 1 
            },
            lastActive: new Date().toISOString(),
            signalQuality: "excellent"
          },
          {
            id: "CAM-CP-04",
            name: "CP Central West Lane",
            intersection: "CP Central",
            location: "Central Delhi Hub",
            direction: "East",
            aiDetection: "true",
            type: "CCTV",
            status: "online",
            streamUrl: "",
            detectionAccuracy: 96.2,
            currentDetections: { 
            cars: 25, 
            trucks: 5, 
            buses: 2, 
            bikes: 20, 
            ambulances: 1 
            },
            lastActive: new Date().toISOString(),
            signalQuality: "excellent"
          },
          {
            id: "CAM-CP-11",
            name: "Rajiv Chowk North Lane",
            intersection: "Rajiv Chowk",
            location: "Central Delhi Hub",
            direction: "North",
            aiDetection: "true",
            type: "CCTV",
            status: "online",
            streamUrl: "",
            detectionAccuracy: 96.0,
            currentDetections: {
            cars: 20,
            trucks: 4,
            buses: 3,
            bikes: 10,
            ambulances: 0,
            },
            lastActive: new Date().toISOString(),
            signalQuality: "excellent",
        },
        {
            id: "CAM-CP-12",
            name: "Rajiv Chowk South Lane",
            intersection: "Rajiv Chowk",
            location: "Central Delhi Hub",
            direction: "South",
            aiDetection: "true",
            type: "CCTV",
            status: "online",
            streamUrl: "",
            detectionAccuracy: 95.8,
            currentDetections: {
            cars: 19,
            trucks: 5,
            buses: 2,
            bikes: 11,
            ambulances: 1,
            },
            lastActive: new Date().toISOString(),
            signalQuality: "good",
        },
        {
            id: "CAM-CP-13",
            name: "Rajiv Chowk East Lane",
            intersection: "Rajiv Chowk",
            location: "Central Delhi Hub",
            direction: "East",
            aiDetection: "true",
            type: "CCTV",
            status: "online",
            streamUrl: "",
            detectionAccuracy: 96.5,
            currentDetections: {
            cars: 21,
            trucks: 3,
            buses: 2,
            bikes: 9,
            ambulances: 0,
            },
            lastActive: new Date().toISOString(),
            signalQuality: "excellent",
        },
        {
            id: "CAM-CP-14",
            name: "Rajiv Chowk West Lane",
            intersection: "Rajiv Chowk",
            location: "Central Delhi Hub",
            direction: "West",
            aiDetection: "true",
            type: "CCTV",
            status: "online",
            streamUrl: "",
            detectionAccuracy: 95.9,
            currentDetections: {
            cars: 22,
            trucks: 4,
            buses: 3,
            bikes: 10,
            ambulances: 0,
            },
            lastActive: new Date().toISOString(),
            signalQuality: "good",
        },

        // Punjabi Bagh cameras
        {
            id: "CAM-CP-21",
            name: "Punjabi Bagh North Lane",
            intersection: "Punjabi Bagh",
            location: "Central Delhi Hub",
            direction: "North",
            aiDetection: "true",
            type: "CCTV",
            status: "online",
            streamUrl: "",
            detectionAccuracy: 96.1,
            currentDetections: {
            cars: 18,
            trucks: 6,
            buses: 1,
            bikes: 12,
            ambulances: 0,
            },
            lastActive: new Date().toISOString(),
            signalQuality: "excellent",
        },
        {
            id: "CAM-CP-22",
            name: "Punjabi Bagh South Lane",
            intersection: "Punjabi Bagh",
            location: "Central Delhi Hub",
            direction: "South",
            aiDetection: "true",
            type: "CCTV",
            status: "online",
            streamUrl: "",
            detectionAccuracy: 95.7,
            currentDetections: {
            cars: 19,
            trucks: 5,
            buses: 2,
            bikes: 11,
            ambulances: 1,
            },
            lastActive: new Date().toISOString(),
            signalQuality: "good",
        },
        {
            id: "CAM-CP-23",
            name: "Punjabi Bagh East Lane",
            intersection: "Punjabi Bagh",
            location: "Central Delhi Hub",
            direction: "East",
            aiDetection: "true",
            type: "CCTV",
            status: "online",
            streamUrl: "",
            detectionAccuracy: 96.3,
            currentDetections: {
            cars: 20,
            trucks: 4,
            buses: 2,
            bikes: 10,
            ambulances: 0,
            },
            lastActive: new Date().toISOString(),
            signalQuality: "excellent",
        },
        {
            id: "CAM-CP-24",
            name: "Punjabi Bagh West Lane",
            intersection: "Punjabi Bagh",
            location: "Central Delhi Hub",
            direction: "West",
            aiDetection: "true",
            type: "CCTV",
            status: "online",
            streamUrl: "",
            detectionAccuracy: 95.8,
            currentDetections: {
            cars: 19,
            trucks: 5,
            buses: 3,
            bikes: 9,
            ambulances: 0,
            },
            lastActive: new Date().toISOString(),
            signalQuality: "good",
        },

        // Kashmere Gate cameras
        {
            id: "CAM-CP-31",
            name: "Kashmere Gate North Lane",
            intersection: "Kashmere Gate",
            location: "Central Delhi Hub",
            direction: "North",
            aiDetection: "true",
            type: "CCTV",
            status: "online",
            streamUrl: "",
            detectionAccuracy: 96.0,
            currentDetections: {
            cars: 23,
            trucks: 5,
            buses: 1,
            bikes: 13,
            ambulances: 0,
            },
            lastActive: new Date().toISOString(),
            signalQuality: "excellent",
        },
        {
            id: "CAM-CP-32",
            name: "Kashmere Gate South Lane",
            intersection: "Kashmere Gate",
            location: "Central Delhi Hub",
            direction: "South",
            aiDetection: "true",
            type: "CCTV",
            status: "online",
            streamUrl: "",
            detectionAccuracy: 95.5,
            currentDetections: {
            cars: 21,
            trucks: 7,
            buses: 2,
            bikes: 10,
            ambulances: 1,
            },
            lastActive: new Date().toISOString(),
            signalQuality: "good",
        },
        {
            id: "CAM-CP-33",
            name: "Kashmere Gate East Lane",
            intersection: "Kashmere Gate",
            location: "Central Delhi Hub",
            direction: "East",
            aiDetection: "true",
            type: "CCTV",
            status: "online",
            streamUrl: "",
            detectionAccuracy: 96.4,
            currentDetections: {
            cars: 22,
            trucks: 4,
            buses: 3,
            bikes: 12,
            ambulances: 0,
            },
            lastActive: new Date().toISOString(),
            signalQuality: "excellent",
        },
        {
            id: "CAM-CP-34",
            name: "Kashmere Gate West Lane",
            intersection: "Kashmere Gate",
            location: "Central Delhi Hub",
            direction: "West",
            aiDetection: "true",
            type: "CCTV",
            status: "online",
            streamUrl: "",
            detectionAccuracy: 95.7,
            currentDetections: {
            cars: 23,
            trucks: 5,
            buses: 2,
            bikes: 11,
            ambulances: 0,
            },
            lastActive: new Date().toISOString(),
            signalQuality: "good",
        },

        // Model Town cameras
        {
            id: "CAM-CP-41",
            name: "Model Town North Lane",
            intersection: "Model Town",
            location: "Central Delhi Hub",
            direction: "North",
            aiDetection: "true",
            type: "CCTV",
            status: "online",
            streamUrl: "",
            detectionAccuracy: 96.2,
            currentDetections: {
            cars: 20,
            trucks: 6,
            buses: 3,
            bikes: 14,
            ambulances: 1,
            },
            lastActive: new Date().toISOString(),
            signalQuality: "excellent",
        },
        {
            id: "CAM-CP-42",
            name: "Model Town South Lane",
            intersection: "Model Town",
            location: "Central Delhi Hub",
            direction: "South",
            aiDetection: "true",
            type: "CCTV",
            status: "online",
            streamUrl: "",
            detectionAccuracy: 95.8,
            currentDetections: {
            cars: 19,
            trucks: 5,
            buses: 2,
            bikes: 12,
            ambulances: 0,
            },
            lastActive: new Date().toISOString(),
            signalQuality: "good",
        },
        {
            id: "CAM-CP-43",
            name: "Model Town East Lane",
            intersection: "Model Town",
            location: "Central Delhi Hub",
            direction: "East",
            aiDetection: "true",
            type: "CCTV",
            status: "online",
            streamUrl: "",
            detectionAccuracy: 96.5,
            currentDetections: {
            cars: 21,
            trucks: 4,
            buses: 3,
            bikes: 11,
            ambulances: 0,
            },
            lastActive: new Date().toISOString(),
            signalQuality: "excellent",
        },
        {
            id: "CAM-CP-44",
            name: "Model Town West Lane",
            intersection: "Model Town",
            location: "Central Delhi Hub",
            direction: "West",
            aiDetection: "true",
            type: "CCTV",
            status: "online",
            streamUrl: "",
            detectionAccuracy: 95.9,
            currentDetections: {
            cars: 22,
            trucks: 5,
            buses: 2,
            bikes: 12,
            ambulances: 0,
            },
            lastActive: new Date().toISOString(),
            signalQuality: "good",
        },

        // Shalimar Bagh cameras
        {
            id: "CAM-CP-51",
            name: "Shalimar Bagh North Lane",
            intersection: "Shalimar Bagh",
            location: "Central Delhi Hub",
            direction: "North",
            aiDetection: "true",
            type: "CCTV",
            status: "online",
            streamUrl: "",
            detectionAccuracy: 96.1,
            currentDetections: {
            cars: 21,
            trucks: 5,
            buses: 2,
            bikes: 14,
            ambulances: 1,
            },
            lastActive: new Date().toISOString(),
            signalQuality: "excellent",
        },
        {
            id: "CAM-CP-52",
            name: "Shalimar Bagh South Lane",
            intersection: "Shalimar Bagh",
            location: "Central Delhi Hub",
            direction: "South",
            aiDetection: "true",
            type: "CCTV",
            status: "online",
            streamUrl: "",
            detectionAccuracy: 95.7,
            currentDetections: {
            cars: 20,
            trucks: 6,
            buses: 3,
            bikes: 13,
            ambulances: 0,
            },
            lastActive: new Date().toISOString(),
            signalQuality: "good",
        },
        {
            id: "CAM-CP-53",
            name: "Shalimar Bagh East Lane",
            intersection: "Shalimar Bagh",
            location: "Central Delhi Hub",
            direction: "East",
            aiDetection: "true",
            type: "CCTV",
            status: "online",
            streamUrl: "",
            detectionAccuracy: 96.3,
            currentDetections: {
            cars: 22,
            trucks: 4,
            buses: 2,
            bikes: 11,
            ambulances: 0,
            },
            lastActive: new Date().toISOString(),
            signalQuality: "excellent",
        },
        {
            id: "CAM-CP-54",
            name: "Shalimar Bagh West Lane",
            intersection: "Shalimar Bagh",
            location: "Central Delhi Hub",
            direction: "West",
            aiDetection: "true",
            type: "CCTV",
            status: "online",
            streamUrl: "",
            detectionAccuracy: 95.8,
            currentDetections: {
            cars: 20,
            trucks: 5,
            buses: 3,
            bikes: 12,
            ambulances: 0,
            },
            lastActive: new Date().toISOString(),
            signalQuality: "good",
        },

        // Chandni Chowk cameras
        {
            id: "CAM-CP-61",
            name: "Chandni Chowk North Lane",
            intersection: "Chandni Chowk",
            location: "Central Delhi Hub",
            direction: "North",
            aiDetection: "true",
            type: "CCTV",
            status: "online",
            streamUrl: "",
            detectionAccuracy: 96.0,
            currentDetections: {
            cars: 23,
            trucks: 5,
            buses: 1,
            bikes: 13,
            ambulances: 1,
            },
            lastActive: new Date().toISOString(),
            signalQuality: "excellent",
        },
        {
            id: "CAM-CP-62",
            name: "Chandni Chowk South Lane",
            intersection: "Chandni Chowk",
            location: "Central Delhi Hub",
            direction: "South",
            aiDetection: "true",
            type: "CCTV",
            status: "online",
            streamUrl: "",
            detectionAccuracy: 95.5,
            currentDetections: {
            cars: 21,
            trucks: 7,
            buses: 2,
            bikes: 10,
            ambulances: 0,
            },
            lastActive: new Date().toISOString(),
            signalQuality: "good",
        },
        {
            id: "CAM-CP-63",
            name: "Chandni Chowk East Lane",
            intersection: "Chandni Chowk",
            location: "Central Delhi Hub",
            direction: "East",
            aiDetection: "true",
            type: "CCTV",
            status: "online",
            streamUrl: "",
            detectionAccuracy: 96.4,
            currentDetections: {
            cars: 22,
            trucks: 4,
            buses: 3,
            bikes: 12,
            ambulances: 0,
            },
            lastActive: new Date().toISOString(),
            signalQuality: "excellent",
        },
        {
            id: "CAM-CP-64",
            name: "Chandni Chowk West Lane",
            intersection: "Chandni Chowk",
            location: "Central Delhi Hub",
            direction: "West",
            aiDetection: "true",
            type: "CCTV",
            status: "online",
            streamUrl: "",
            detectionAccuracy: 95.7,
            currentDetections: {
            cars: 23,
            trucks: 5,
            buses: 2,
            bikes: 11,
            ambulances: 0,
            },
            lastActive: new Date().toISOString(),
            signalQuality: "good",
        },
        ],
        sensors: [
          {
            id: "RFID-CP-211",
            name: "CP Emergency Sensor",
            intersection: "Connaught Place Central",
            status: "online",
            signalStrength: 85,
            ambulanceLogs: [
            {
                id: "LOG-001",
                timestamp: "2025-10-02T08:45:23Z",
                vehicleId: "AMB-DL-1234",
                direction: "North"
            },
            {
                id: "LOG-002",
                timestamp: "2025-10-02T09:12:45Z",
                vehicleId: "AMB-DL-5678",
                direction: "South"
            },
            {
                id: "LOG-003",
                timestamp: "2025-10-02T09:45:10Z",
                vehicleId: "AMB-DL-9012",
                direction: "East"
            }
            ],
            // lastEmergency: "2 hours ago",
            emergencyVehiclesDetected: 12,
            responseTime: "1.2s"
          },
          {
            id: "RFID-CP-231",
            name: "CP Emergency Sensor",
            intersection: "CP Central",
            status: "online",
            signalStrength: 85,
            responseTime: "1.2s",
            
            // ✅ ADD: Ambulance logs array
            ambulanceLogs: [
            {
                id: "LOG-001",
                timestamp: "2025-10-02T08:45:23Z",
                vehicleId: "AMB-DL-1234",
                direction: "North"
            },
            {
                id: "LOG-002",
                timestamp: "2025-10-02T09:12:45Z",
                vehicleId: "AMB-DL-5678",
                direction: "South"
            },
            {
                id: "LOG-003",
                timestamp: "2025-10-02T09:45:10Z",
                vehicleId: "AMB-DL-9012",
                direction: "East"
            }
            ],
            emergencyVehiclesDetected: 12,
          },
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

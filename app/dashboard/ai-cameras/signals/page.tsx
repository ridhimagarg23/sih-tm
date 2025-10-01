"use client"

import { useState } from "react"
import {
  MapPin,
  Camera,
  AlertTriangle,
  Radio,
  Activity,
  Settings,
  BarChart3,
  Car,
  Ambulance,
  Clock,
  Edit3,
  Check,
  MoveLeft,
  MoveRight,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Input } from "@/components/ui/input"

// Mock data for a single signal with 2 lanes (4 cameras total)
const signalData = {
  id: "INT-CP-01",
  name: "Connaught Place",
  location: "Central Delhi Hub",
  lanes: [
    {
      id: "LANE-1",
      direction1: "North",
      direction2: "South",
      currentSignal: "green",
      signalTimer: 45,
      cameras: [
        {
          id: "CAM-CP-01A",
          status: "online",
          thumbnail: "/images/traffic-camera-view-of-busy-intersection.jpg",
          vehicleCount: 28,
          ambulanceCount: 1,
          rfidActive: true,
        },
        {
          id: "CAM-CP-01B",
          status: "online",
          thumbnail: "/images/traffic-camera-view-of-city-road.jpg",
          vehicleCount: 34,
          ambulanceCount: 0,
          rfidActive: true,
        },
      ],
    },
    {
      id: "LANE-2",
      direction1: "East",
      direction2: "West",
      currentSignal: "red",
      signalTimer: 12,
      cameras: [
        {
          id: "CAM-CP-02A",
          status: "online",
          thumbnail: "/images/commercial-area-traffic-camera.jpg",
          vehicleCount: 42,
          ambulanceCount: 0,
          rfidActive: true,
        },
        {
          id: "CAM-CP-02B",
          status: "online",
          thumbnail: "/images/busy-market-street-camera-view.jpg",
          vehicleCount: 38,
          ambulanceCount: 1,
          rfidActive: false,
        },
      ],
    },
  ],
}

export default function SignalsPage() {
  const [hoveredCamera, setHoveredCamera] = useState<string | null>(null)
  const [editingTimer, setEditingTimer] = useState<string | null>(null)
  const [timerValue, setTimerValue] = useState<{ [key: string]: number }>({})
  const [laneSignals, setLaneSignals] = useState<{ [key: string]: string }>({
    "LANE-1": signalData.lanes[0].currentSignal,
    "LANE-2": signalData.lanes[1].currentSignal,
  })
  const [laneTimers, setLaneTimers] = useState<{ [key: string]: number }>({
    "LANE-1": signalData.lanes[0].signalTimer,
    "LANE-2": signalData.lanes[1].signalTimer,
  })

  const getSignalColor = (signal: string) => {
    switch (signal) {
      case "red":
        return "bg-red-500"
      case "yellow":
        return "bg-yellow-500"
      case "green":
        return "bg-emerald-500"
      default:
        return "bg-gray-500"
    }
  }

  const handleSignalClick = (laneId: string, newSignal: string) => {
    setLaneSignals({ ...laneSignals, [laneId]: newSignal })
    console.log(`[v0] Changed signal for ${laneId} to ${newSignal}`)
  }

  const handleOverrideClick = (laneId: string, currentTimer: number) => {
    setEditingTimer(laneId)
    setTimerValue({ ...timerValue, [laneId]: currentTimer })
  }

  const handleTimerSave = (laneId: string) => {
    const newTimer = timerValue[laneId]
    setLaneTimers({ ...laneTimers, [laneId]: newTimer })
    console.log(`[v0] Saved timer for ${laneId}: ${newTimer}s`)
    setEditingTimer(null)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-gray-200 min-h-screen fixed">
          <div className="p-4">
            <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">Control Center</h2>
            <nav className="space-y-2">
              <Link
                href="/dashboard"
                className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
              >
                <BarChart3 className="w-5 h-5" />
                Dashboard
              </Link>
              <a href="#" className="flex items-center gap-3 px-3 py-2 text-blue-600 bg-blue-50 rounded-lg font-medium">
                <MapPin className="w-5 h-5" />
                Traffic Signals
              </a>
              <Link
                href="/dashboard/ai-cameras"
                className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
              >
                <Camera className="w-5 h-5" />
                AI Cameras
              </Link>
              <a
                href="#"
                className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
              >
                <Radio className="w-5 h-5" />
                RFID Sensors
              </a>
              <a
                href="#"
                className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
              >
                <AlertTriangle className="w-5 h-5" />
                Emergency Alerts
                <Badge className="ml-auto bg-red-500 text-white text-xs">0</Badge>
              </a>
              <a
                href="#"
                className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
              >
                <Activity className="w-5 h-5" />
                Analytics
              </a>
              <a
                href="#"
                className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
              >
                <Settings className="w-5 h-5" />
                Settings
              </a>
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 ml-64 p-8">
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-1">{signalData.name}</h1>
                <p className="text-sm text-gray-500">{signalData.location} • 2 Lanes • 4 Cameras</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-gray-200 shadow-sm">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                  <span className="text-sm font-medium text-gray-700">All Systems Active</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {signalData.lanes.map((lane) => (
              <div
                key={lane.id}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                {/* Lane Header */}
                <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                  <div className="flex items-center justify-center gap-8">
                    <div className="flex items-center gap-2">
                      <MoveLeft className="w-6 h-6 text-gray-700" />
                      <span className="text-base font-semibold text-gray-900">{lane.direction1}</span>
                    </div>
                    <div className="w-px h-6 bg-gray-300" />
                    <div className="flex items-center gap-2">
                      <span className="text-base font-semibold text-gray-900">{lane.direction2}</span>
                      <MoveRight className="w-6 h-6 text-gray-700" />
                    </div>
                  </div>
                </div>

                {/* Lane Content: Camera 1 | Signal Controls | Camera 2 */}
                <div className="p-6">
                  <div className="grid grid-cols-[1fr_auto_1fr] gap-6 items-start">
                    {/* Left Camera */}
                    <div className="space-y-3">
                      <div
                        className="relative bg-gray-900 rounded-lg overflow-hidden border border-gray-200 cursor-pointer group"
                        style={{ height: "320px" }}
                        onMouseEnter={() => setHoveredCamera(lane.cameras[0].id)}
                        onMouseLeave={() => setHoveredCamera(null)}
                      >
                        <video
                        //   src={lane.cameras[0].thumbnail || "/videos/signal1.mp4"}
                          src="/videos/signal1.mp4"
                          autoPlay
                          loop
                          muted
                          playsInline
                          className="w-full h-full object-cover"
                        />
                        {/* {hoveredCamera === lane.cameras[0].id && (
                          <div className="absolute inset-0 bg-blue-500/10 border-2 border-blue-500 rounded-lg" />
                        )} */}
                      </div>

                      {/* Camera Stats */}
                      <div className="flex items-center justify-center gap-2 flex-wrap">
                        <div className="flex items-center gap-1.5 bg-blue-50 text-blue-700 text-sm font-medium px-3 py-1.5 rounded-lg border border-blue-200">
                          <Car className="w-4 h-4" />
                          <span>{lane.cameras[0].vehicleCount}</span>
                        </div>
                        <div className="flex items-center gap-1.5 bg-red-50 text-red-700 text-sm font-medium px-3 py-1.5 rounded-lg border border-red-200">
                          <Ambulance className="w-4 h-4" />
                          <span>{lane.cameras[0].ambulanceCount}</span>
                        </div>
                        <div
                          className={`flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-lg border ${
                            lane.cameras[0].rfidActive
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                              : "bg-red-50 text-red-700 border-red-200"
                          }`}
                        >
                          <Radio className="w-4 h-4" />
                          <span>RFID {lane.cameras[0].rfidActive ? "Active" : "Inactive"}</span>
                        </div>
                        <div
                          className={`flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-lg border ${
                            lane.cameras[0].status === "online"
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                              : "bg-gray-100 text-gray-700 border-gray-200"
                          }`}
                        >
                          <div
                            className={`w-2 h-2 rounded-full ${
                              lane.cameras[0].status === "online" ? "bg-emerald-500" : "bg-gray-500"
                            }`}
                          />
                          <span>{lane.cameras[0].status === "online" ? "Online" : "Offline"}</span>
                        </div>
                      </div>
                    </div>

                    {/* Signal Controls */}
                    <div className="flex flex-col items-center justify-center gap-4 px-6" style={{ height: "320px" }}>
                      {/* Traffic Light - Clickable circles */}
                      <div className="bg-gray-900 rounded-2xl p-4 border-2 border-gray-300 shadow-lg">
                        <div className="flex flex-col gap-3">
                          <button
                            onClick={() => handleSignalClick(lane.id, "red")}
                            className={`w-12 h-12 rounded-full transition-all ${
                              laneSignals[lane.id] === "red"
                                ? "bg-red-500 shadow-lg shadow-red-500/50 scale-110"
                                : "bg-gray-700 hover:bg-gray-600"
                            } cursor-pointer`}
                            title="Set Red Signal"
                          />
                          <button
                            onClick={() => handleSignalClick(lane.id, "yellow")}
                            className={`w-12 h-12 rounded-full transition-all ${
                              laneSignals[lane.id] === "yellow"
                                ? "bg-yellow-500 shadow-lg shadow-yellow-500/50 scale-110"
                                : "bg-gray-700 hover:bg-gray-600"
                            } cursor-pointer`}
                            title="Set Yellow Signal"
                          />
                          <button
                            onClick={() => handleSignalClick(lane.id, "green")}
                            className={`w-12 h-12 rounded-full transition-all ${
                              laneSignals[lane.id] === "green"
                                ? "bg-emerald-500 shadow-lg shadow-emerald-500/50 scale-110"
                                : "bg-gray-700 hover:bg-gray-600"
                            } cursor-pointer`}
                            title="Set Green Signal"
                          />
                        </div>
                      </div>

                      {/* Timer and Override */}
                      <div className="flex flex-col items-center gap-2">
                        {editingTimer === lane.id ? (
                          <div className="flex items-center gap-2">
                            <Input
                              type="number"
                              value={timerValue[lane.id] || laneTimers[lane.id]}
                              onChange={(e) =>
                                setTimerValue({
                                  ...timerValue,
                                  [lane.id]: Number.parseInt(e.target.value) || 0,
                                })
                              }
                              className="w-16 h-8 text-sm text-center border-gray-300"
                            />
                            <Button
                              size="sm"
                              onClick={() => handleTimerSave(lane.id)}
                              className="h-8 px-3 text-sm bg-emerald-600 hover:bg-emerald-700 text-white"
                            >
                              <Check className="w-4 h-4" />
                            </Button>
                          </div>
                        ) : (
                          <>
                            <div className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-lg border border-gray-300">
                              <Clock className="w-4 h-4 text-gray-600" />
                              <span className="text-sm font-mono font-bold text-gray-900">{laneTimers[lane.id]}s</span>
                            </div>
                            <button
                              onClick={() => handleOverrideClick(lane.id, laneTimers[lane.id])}
                              className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1 hover:underline"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                              Override
                            </button>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Right Camera */}
                    <div className="space-y-3">
                      <div
                        className="relative bg-gray-900 rounded-lg overflow-hidden border border-gray-200 cursor-pointer group"
                        style={{ height: "320px" }}
                        onMouseEnter={() => setHoveredCamera(lane.cameras[1].id)}
                        onMouseLeave={() => setHoveredCamera(null)}
                      >
                        <video
                          src="/videos/signal1.mp4"
                          autoPlay
                          loop
                          muted
                          playsInline
                          className="w-full h-full object-cover"
                        />
                        
                        {/* {hoveredCamera === lane.cameras[1].id && (
                          <div className="absolute inset-0 bg-blue-500/10 border-2 border-blue-500 rounded-lg" />
                        )} */}
                      </div>

                      {/* Camera Stats */}
                      <div className="flex items-center justify-center gap-2 flex-wrap">
                        <div className="flex items-center gap-1.5 bg-blue-50 text-blue-700 text-sm font-medium px-3 py-1.5 rounded-lg border border-blue-200">
                          <Car className="w-4 h-4" />
                          <span>{lane.cameras[1].vehicleCount}</span>
                        </div>
                        <div className="flex items-center gap-1.5 bg-red-50 text-red-700 text-sm font-medium px-3 py-1.5 rounded-lg border border-red-200">
                          <Ambulance className="w-4 h-4" />
                          <span>{lane.cameras[1].ambulanceCount}</span>
                        </div>
                        <div
                          className={`flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-lg border ${
                            lane.cameras[1].rfidActive
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                              : "bg-red-50 text-red-700 border-red-200"
                          }`}
                        >
                          <Radio className="w-4 h-4" />
                          <span>RFID {lane.cameras[1].rfidActive ? "Active" : "Inactive"}</span>
                        </div>
                        <div
                          className={`flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-lg border ${
                            lane.cameras[1].status === "online"
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                              : "bg-gray-100 text-gray-700 border-gray-200"
                          }`}
                        >
                          <div
                            className={`w-2 h-2 rounded-full ${
                              lane.cameras[1].status === "online" ? "bg-emerald-500" : "bg-gray-500"
                            }`}
                          />
                          <span>{lane.cameras[1].status === "online" ? "Online" : "Offline"}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}

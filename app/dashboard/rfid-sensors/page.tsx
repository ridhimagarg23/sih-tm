"use client"

import { useState } from "react"
import {
  Radio,
  MapPin,
  Plus,
  Edit,
  Navigation,
  Ambulance,
  AlertTriangle,
  Activity,
  Settings,
  BarChart3,
  Camera,
  FileText,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

interface RFIDSensor {
  id: string
  name: string
  intersection: string
  range: string
  direction: string
  status: "online" | "offline"
  ambulanceCount: number
  lastEmergency: string
  detections: Detection[]
}

interface Detection {
  id: string
  ambulanceId: string
  location: string
  priorityGiven: string
  timestamp: Date
}

const initialSensors: RFIDSensor[] = [
  {
    id: "1",
    name: "SENSOR 01",
    intersection: "Connaught Place Central",
    range: "200m",
    direction: "North",
    status: "online",
    ambulanceCount: 2,
    lastEmergency: "2 min ago",
    detections: [
      {
        id: "1",
        ambulanceId: "AMB-DL-2847",
        location: "AIIMS Intersection",
        priorityGiven: "2 min ago",
        timestamp: new Date(Date.now() - 2 * 60 * 1000),
      },
      {
        id: "2",
        ambulanceId: "AMB-DL-1923",
        location: "Connaught Place Central",
        priorityGiven: "15 min ago",
        timestamp: new Date(Date.now() - 15 * 60 * 1000),
      },
    ],
  },
  {
    id: "2",
    name: "SENSOR 02",
    intersection: "AIIMS Emergency Junction",
    range: "200m",
    direction: "East",
    status: "online",
    ambulanceCount: 5,
    lastEmergency: "40 mins ago",
    detections: [
      {
        id: "3",
        ambulanceId: "AMB-DL-5621",
        location: "AIIMS Emergency Junction",
        priorityGiven: "40 mins ago",
        timestamp: new Date(Date.now() - 40 * 60 * 1000),
      },
      {
        id: "4",
        ambulanceId: "AMB-DL-3344",
        location: "AIIMS Emergency Junction",
        priorityGiven: "1 hour ago",
        timestamp: new Date(Date.now() - 60 * 60 * 1000),
      },
      {
        id: "5",
        ambulanceId: "AMB-DL-7788",
        location: "AIIMS Emergency Junction",
        priorityGiven: "2 hours ago",
        timestamp: new Date(Date.now() - 120 * 60 * 1000),
      },
    ],
  },
  {
    id: "3",
    name: "SENSOR 03",
    intersection: "Rajouri Garden Main",
    range: "200m",
    direction: "South",
    status: "online",
    ambulanceCount: 0,
    lastEmergency: "1 hour ago",
    detections: [
      {
        id: "6",
        ambulanceId: "AMB-DL-9012",
        location: "Rajouri Garden Main",
        priorityGiven: "1 hour ago",
        timestamp: new Date(Date.now() - 60 * 60 * 1000),
      },
    ],
  },
  {
    id: "4",
    name: "SENSOR 04",
    intersection: "Chandni Chowk Square",
    range: "200m",
    direction: "West",
    status: "online",
    ambulanceCount: 1,
    lastEmergency: "15 mins ago",
    detections: [
      {
        id: "7",
        ambulanceId: "AMB-DL-4455",
        location: "Chandni Chowk Square",
        priorityGiven: "15 mins ago",
        timestamp: new Date(Date.now() - 15 * 60 * 1000),
      },
    ],
  },
  {
    id: "5",
    name: "SENSOR 05",
    intersection: "ITO Intersection",
    range: "200m",
    direction: "North-East",
    status: "online",
    ambulanceCount: 3,
    lastEmergency: "5 mins ago",
    detections: [
      {
        id: "8",
        ambulanceId: "AMB-DL-6677",
        location: "ITO Intersection",
        priorityGiven: "5 mins ago",
        timestamp: new Date(Date.now() - 5 * 60 * 1000),
      },
      {
        id: "9",
        ambulanceId: "AMB-DL-8899",
        location: "ITO Intersection",
        priorityGiven: "25 mins ago",
        timestamp: new Date(Date.now() - 25 * 60 * 1000),
      },
    ],
  },
]

export default function RFIDSensorsPage() {
  const [sensors, setSensors] = useState<RFIDSensor[]>(initialSensors)
  const [searchQuery, setSearchQuery] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isLogDialogOpen, setIsLogDialogOpen] = useState(false)
  const [selectedSensor, setSelectedSensor] = useState<RFIDSensor | null>(null)

  const [formData, setFormData] = useState({
    name: "",
    intersection: "",
    range: "200m",
    direction: "",
  })

  const filteredSensors = sensors.filter(
    (sensor) =>
      sensor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sensor.intersection.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const handleAddSensor = () => {
    const newSensor: RFIDSensor = {
      id: String(sensors.length + 1),
      name: formData.name || `SENSOR ${String(sensors.length + 1).padStart(2, "0")}`,
      intersection: formData.intersection,
      range: formData.range,
      direction: formData.direction,
      status: "online",
      ambulanceCount: 0,
      lastEmergency: "Never",
      detections: [],
    }
    setSensors([...sensors, newSensor])
    setIsAddDialogOpen(false)
    setFormData({ name: "", intersection: "", range: "200m", direction: "" })
  }

  const handleEditSensor = () => {
    if (!selectedSensor) return
    setSensors(
      sensors.map((sensor) =>
        sensor.id === selectedSensor.id
          ? {
              ...sensor,
              name: formData.name,
              intersection: formData.intersection,
              range: formData.range,
              direction: formData.direction,
            }
          : sensor,
      ),
    )
    setIsEditDialogOpen(false)
    setSelectedSensor(null)
    setFormData({ name: "", intersection: "", range: "200m", direction: "" })
  }

  const openEditDialog = (sensor: RFIDSensor) => {
    setSelectedSensor(sensor)
    setFormData({
      name: sensor.name,
      intersection: sensor.intersection,
      range: sensor.range,
      direction: sensor.direction,
    })
    setIsEditDialogOpen(true)
  }

  const openLogDialog = (sensor: RFIDSensor) => {
    setSelectedSensor(sensor)
    setIsLogDialogOpen(true)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        <aside className="w-64 bg-white border-r border-gray-200 min-h-screen fixed">
          <div className="p-4">
            <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">Control Center</h2>
            <nav className="space-y-2">
              <Link
                href="/dashboard"
                className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg"
              >
                <BarChart3 className="w-5 h-5" />
                Dashboard
              </Link>
              <Link
                href="/dashboard/intersections"
                aria-label="Go to intersections"
                className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg"
              >
                <MapPin className="w-5 h-5" />
                Intersections
              </Link>
              <Link
                href="/dashboard/ai-cameras"
                className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg"
              >
                <Camera className="w-5 h-5" />
                AI Cameras
              </Link>
              <a href="#" className="flex items-center gap-3 px-3 py-2 text-blue-600 bg-blue-50 rounded-lg font-medium">
                <Radio className="w-5 h-5" />
                RFID Sensors
              </a>
              <a href="#" className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg">
                <AlertTriangle className="w-5 h-5" />
                Emergency Alerts
                <Badge className="ml-auto bg-red-500 text-white text-xs">0</Badge>
              </a>
              <a href="#" className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg">
                <Activity className="w-5 h-5" />
                Analytics
              </a>
              <a href="#" className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg">
                <Settings className="w-5 h-5" />
                Settings
              </a>
            </nav>
          </div>
        </aside>

        <main className="flex-1 ml-64 p-8">
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">RFID Sensor Network</h1>
                <p className="text-sm text-gray-500 mt-0.5">{sensors.length} sensors monitored</p>
              </div>
              <Button onClick={() => setIsAddDialogOpen(true)} className="bg-blue-600 hover:bg-blue-700 text-white">
                <Plus className="w-4 h-4 mr-2" />
                Add Sensor
              </Button>
            </div>

            <div className="relative">
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <Input
                type="text"
                placeholder="Search sensors by name or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-11 bg-white border-gray-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
            {filteredSensors.map((sensor) => (
              <div
                key={sensor.id}
                className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center justify-center gap-2 mb-2.5">
                  <Radio className="w-5 h-5 text-gray-700" />
                  <h3 className="text-lg font-bold text-gray-900 leading-tight">{sensor.name}</h3>
                </div>

                <div className="flex items-start gap-2 mb-3.5">
                  <MapPin className="w-3.5 h-3.5 text-gray-400 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-gray-500 text-left break-words">{sensor.intersection}</p>
                </div>

                <div className="space-y-2 mb-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700 font-medium">Range</span>
                    <span className="text-sm font-semibold text-gray-900">{sensor.range}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700 font-medium">Direction</span>
                    <div className="flex items-center gap-1">
                      <Navigation className="w-3 h-3 text-gray-500" />
                      <span className="text-sm font-semibold text-gray-900">{sensor.direction}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700 font-medium">Status</span>
                    <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 text-sm font-semibold px-2.5 py-1 rounded-md border border-emerald-100">
                      <Radio className="w-3 h-3" />
                      Online
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-2 mb-2 pb-3 border-b border-gray-100">
                  <div className="flex items-center gap-1.5 bg-red-100 text-red-700 text-sm font-semibold px-3 py-1.5 rounded-lg">
                    <Ambulance className="w-4 h-4" />
                    <span>{sensor.ambulanceCount}</span>
                  </div>
                </div>

                <div className="mb-3 text-center">
                  <p className="text-xs text-gray-500">
                    Last Emergency: <span className="font-semibold text-gray-700">{sensor.lastEmergency}</span>
                  </p>
                </div>

                <div className="space-y-2">
                  <Button
                    size="lg"
                    onClick={() => openLogDialog(sensor)}
                    className="w-full h-11 bg-white hover:bg-gray-50 text-gray-900 border border-gray-300 font-semibold shadow-sm"
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    View Log
                  </Button>
                  <Button
                    size="default"
                    variant="outline"
                    onClick={() => openEditDialog(sensor)}
                    className="w-full h-10 font-semibold border-gray-300 hover:bg-gray-50"
                  >
                    <Edit className="w-4 h-4 mr-1.5" />
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {filteredSensors.length === 0 && (
            <div className="text-center py-16 bg-white rounded-xl border-2 border-dashed border-gray-200">
              <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Radio className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-600 font-medium mb-1">No sensors found</p>
              <p className="text-sm text-gray-400">Try adjusting your search query</p>
            </div>
          )}
        </main>
      </div>

      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">Add New RFID Sensor</DialogTitle>
            <DialogDescription>Add a new RFID sensor to the monitoring network</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name" className="font-medium">
                Sensor Name
              </Label>
              <Input
                id="name"
                placeholder="e.g., SENSOR 06"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="h-10"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="intersection" className="font-medium">
                Intersection
              </Label>
              <Input
                id="intersection"
                placeholder="e.g., Nehru Place Junction"
                value={formData.intersection}
                onChange={(e) => setFormData({ ...formData, intersection: e.target.value })}
                className="h-10"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="range" className="font-medium">
                Range
              </Label>
              <Input
                id="range"
                placeholder="e.g., 200m"
                value={formData.range}
                onChange={(e) => setFormData({ ...formData, range: e.target.value })}
                className="h-10"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="direction" className="font-medium">
                Direction
              </Label>
              <Select
                value={formData.direction}
                onValueChange={(value) => setFormData({ ...formData, direction: value })}
              >
                <SelectTrigger className="h-10">
                  <SelectValue placeholder="Select direction" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="North">North</SelectItem>
                  <SelectItem value="South">South</SelectItem>
                  <SelectItem value="East">East</SelectItem>
                  <SelectItem value="West">West</SelectItem>
                  <SelectItem value="North-East">North-East</SelectItem>
                  <SelectItem value="North-West">North-West</SelectItem>
                  <SelectItem value="South-East">South-East</SelectItem>
                  <SelectItem value="South-West">South-West</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddSensor} className="bg-blue-600 hover:bg-blue-700">
              Add Sensor
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">Edit RFID Sensor</DialogTitle>
            <DialogDescription>Update sensor details</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="edit-name" className="font-medium">
                Sensor Name
              </Label>
              <Input
                id="edit-name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="h-10"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-intersection" className="font-medium">
                Intersection
              </Label>
              <Input
                id="edit-intersection"
                value={formData.intersection}
                onChange={(e) => setFormData({ ...formData, intersection: e.target.value })}
                className="h-10"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-range" className="font-medium">
                Range
              </Label>
              <Input
                id="edit-range"
                value={formData.range}
                onChange={(e) => setFormData({ ...formData, range: e.target.value })}
                className="h-10"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-direction" className="font-medium">
                Direction
              </Label>
              <Select
                value={formData.direction}
                onValueChange={(value) => setFormData({ ...formData, direction: value })}
              >
                <SelectTrigger className="h-10">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="North">North</SelectItem>
                  <SelectItem value="South">South</SelectItem>
                  <SelectItem value="East">East</SelectItem>
                  <SelectItem value="West">West</SelectItem>
                  <SelectItem value="North-East">North-East</SelectItem>
                  <SelectItem value="North-West">North-West</SelectItem>
                  <SelectItem value="South-East">South-East</SelectItem>
                  <SelectItem value="South-West">South-West</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleEditSensor} className="bg-blue-600 hover:bg-blue-700">
              Save Changes
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={isLogDialogOpen} onOpenChange={setIsLogDialogOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">Emergency Detection Log</DialogTitle>
            <DialogDescription>
              {selectedSensor?.name} - {selectedSensor?.intersection}
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Recent Detections</h3>
            {selectedSensor && selectedSensor.detections.length > 0 ? (
              <div className="space-y-3">
                {selectedSensor.detections.map((detection) => (
                  <div
                    key={detection.id}
                    className="bg-red-50 border border-red-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start gap-3">
                      <div className="bg-red-100 p-2 rounded-lg">
                        <Ambulance className="w-5 h-5 text-red-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-gray-900">Ambulance ID: {detection.ambulanceId}</h4>
                          <span className="text-xs text-gray-500">{detection.priorityGiven}</span>
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-sm text-gray-700">
                            <MapPin className="w-3.5 h-3.5 text-gray-500" />
                            <span>
                              <span className="font-medium">Location:</span> {detection.location}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-700">
                            <svg className="w-3.5 h-3.5 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span>
                              <span className="font-medium">Priority Given:</span> {detection.priorityGiven}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
                <Ambulance className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500 font-medium">No detections recorded</p>
                <p className="text-sm text-gray-400 mt-1">Emergency detections will appear here</p>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

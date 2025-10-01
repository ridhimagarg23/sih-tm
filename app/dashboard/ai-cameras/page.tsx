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
  Search,
  Car,
  Ambulance,
  Plus,
  Edit,
  Eye,
  Bike,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"

// Mock data structure
const camerasData = [
  {
    id: "CAM-CP-01",
    name: "CAM 01",
    intersection: "Connaught Place North",
    location: "Central Delhi Hub",
    type: "CCTV",
    direction: "North-East",
    status: "online",
    streamUrl: "rtsp://example.com/stream1",
    aiDetection: true,
    vehicleCount: 45,
    ambulanceCount: 2,
    twoWheelerCount: 18,
    rfidActive: true,
  },
  {
    id: "CAM-CP-02",
    name: "CAM 02",
    intersection: "Connaught Place South",
    location: "Central Delhi Hub",
    type: "CCTV",
    direction: "South-West",
    status: "online",
    streamUrl: "rtsp://example.com/stream2",
    aiDetection: true,
    vehicleCount: 38,
    ambulanceCount: 0,
    twoWheelerCount: 22,
    rfidActive: true,
  },
  {
    id: "CAM-AIIMS-01",
    name: "CAM 03",
    intersection: "AIIMS Emergency Lane",
    location: "Hospital Emergency Zone",
    type: "PTZ",
    direction: "East",
    status: "online",
    streamUrl: "rtsp://example.com/stream3",
    aiDetection: true,
    vehicleCount: 12,
    ambulanceCount: 3,
    twoWheelerCount: 5,
    rfidActive: true,
  },
  {
    id: "CAM-AIIMS-02",
    name: "CAM 04",
    intersection: "AIIMS Main Gate",
    location: "Hospital Emergency Zone",
    type: "CCTV",
    direction: "West",
    status: "online",
    streamUrl: "",
    aiDetection: true,
    vehicleCount: 28,
    ambulanceCount: 1,
    twoWheelerCount: 15,
    rfidActive: true,
  },
  {
    id: "CAM-RG-01",
    name: "CAM 05",
    intersection: "Rajouri Garden East",
    location: "West Delhi Commercial",
    type: "CCTV",
    direction: "North",
    status: "online",
    streamUrl: "rtsp://example.com/stream5",
    aiDetection: true,
    vehicleCount: 52,
    ambulanceCount: 0,
    twoWheelerCount: 31,
    rfidActive: false,
  },
  {
    id: "CAM-RG-02",
    name: "CAM 06",
    intersection: "Rajouri Garden West",
    location: "West Delhi Commercial",
    type: "Dome",
    direction: "South",
    status: "online",
    streamUrl: "rtsp://example.com/stream6",
    aiDetection: true,
    vehicleCount: 41,
    ambulanceCount: 0,
    twoWheelerCount: 19,
    rfidActive: true,
  },
]

type CameraFormData = {
  name: string
  intersection: string
  type: string
  direction: string
  streamUrl: string
}

export default function AiCameras() {
  const [searchQuery, setSearchQuery] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [selectedCamera, setSelectedCamera] = useState<(typeof camerasData)[0] | null>(null)
  const [formData, setFormData] = useState<CameraFormData>({
    name: "",
    intersection: "",
    type: "CCTV",
    direction: "North",
    streamUrl: "",
  })

  const filteredCameras = camerasData.filter(
    (camera) =>
      camera.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      camera.intersection.toLowerCase().includes(searchQuery.toLowerCase()) ||
      camera.id.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const handleAddCamera = () => {
    setFormData({
      name: "",
      intersection: "",
      type: "CCTV",
      direction: "North",
      streamUrl: "",
    })
    setIsAddDialogOpen(true)
  }

  const handleEditCamera = (camera: (typeof camerasData)[0]) => {
    setSelectedCamera(camera)
    setFormData({
      name: camera.name,
      intersection: camera.intersection,
      type: camera.type,
      direction: camera.direction,
      streamUrl: camera.streamUrl || "",
    })
    setIsEditDialogOpen(true)
  }

  const handleSubmit = () => {
    // Handle form submission here
    console.log("Form submitted:", formData)
    setIsAddDialogOpen(false)
    setIsEditDialogOpen(false)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Sidebar - NO CHANGES */}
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
              <a href="#" className="flex items-center gap-3 px-3 py-2 text-blue-600 bg-blue-50 rounded-lg font-medium">
                <Camera className="w-5 h-5" />
                AI Cameras
              </a>
              <a href="#" className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg">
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

        {/* Main Content */}
        <main className="flex-1 ml-64 p-8">
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">AI Camera Network</h1>
                <p className="text-sm text-gray-500 mt-0.5">{filteredCameras.length} cameras monitoring traffic</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2 bg-purple-50 px-3 py-2 rounded-lg border border-purple-200">
                  <div className="w-2 h-2 bg-purple-600 rounded-full" />
                  <span className="text-sm font-medium text-purple-900">
                    {camerasData.filter((c) => c.aiDetection).length} AI Active
                  </span>
                </div>
                <Button onClick={handleAddCamera} className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Camera
                </Button>
              </div>
            </div>

            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Search cameras by name or intersection..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-11 bg-white border-gray-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
            {filteredCameras.map((camera) => (
              <div
                key={camera.id}
                className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center justify-center gap-2 mb-2.5">
                  <Camera className="w-5 h-5 text-gray-700" />
                  <h3 className="text-lg font-bold text-gray-900 leading-tight">{camera.name}</h3>
                </div>

                <div className="flex items-start gap-2 mb-3.5">
                  <MapPin className="w-3.5 h-3.5 text-gray-400 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-gray-500 text-left break-words">{camera.intersection}</p>
                </div>

                <div className="space-y-2 mb-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700 font-medium">Type</span>
                    <span className="text-sm font-semibold text-gray-900">{camera.type}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700 font-medium">Direction</span>
                    <span className="text-sm font-semibold text-gray-900">{camera.direction}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700 font-medium">Status</span>
                    <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 text-sm font-semibold px-2.5 py-1 rounded-md border border-emerald-100">
                      <Radio className="w-3 h-3" />
                      Online
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-2 mb-3.5 pb-3 border-b border-gray-100">
                  <div className="flex items-center gap-1.5 bg-gray-100 text-gray-700 text-sm font-semibold px-3 py-1.5 rounded-lg">
                    <Car className="w-4 h-4" />
                    <span>{camera.vehicleCount}</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-blue-100 text-blue-700 text-sm font-semibold px-3 py-1.5 rounded-lg">
                    <Bike className="w-4 h-4" />
                    <span>{camera.twoWheelerCount}</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-red-100 text-red-700 text-sm font-semibold px-3 py-1.5 rounded-lg">
                    <Ambulance className="w-4 h-4" />
                    <span>{camera.ambulanceCount}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Button
                    size="lg"
                    className="w-full h-11 bg-white hover:bg-gray-50 text-gray-900 border border-gray-300 font-semibold shadow-sm"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    View Feed
                  </Button>
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      size="default"
                      variant="outline"
                      onClick={() => handleEditCamera(camera)}
                      className="h-10 font-semibold border-gray-300 hover:bg-gray-50"
                    >
                      <Edit className="w-4 h-4 mr-1.5" />
                      Edit
                    </Button>
                    <Button
                      size="default"
                      variant="outline"
                      className="h-10 font-semibold border-gray-300 hover:bg-gray-50 bg-transparent"
                    >
                      <MapPin className="w-4 h-4 mr-1.5" />
                      Locate
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredCameras.length === 0 && (
            <div className="text-center py-16 bg-white rounded-xl border-2 border-dashed border-gray-200">
              <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Camera className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-600 font-medium mb-1">No cameras found</p>
              <p className="text-sm text-gray-400">Try adjusting your search query</p>
            </div>
          )}
        </main>
      </div>

      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">Add New Camera</DialogTitle>
            <DialogDescription>Add a new camera to the monitoring network</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name" className="font-medium">
                Camera Name
              </Label>
              <Input
                id="name"
                placeholder="e.g., CAM 07"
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
              <Label htmlFor="type" className="font-medium">
                Type
              </Label>
              <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                <SelectTrigger className="h-10">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="CCTV">CCTV</SelectItem>
                  <SelectItem value="PTZ">PTZ</SelectItem>
                  <SelectItem value="Dome">Dome</SelectItem>
                  <SelectItem value="Bullet">Bullet</SelectItem>
                </SelectContent>
              </Select>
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
            <div className="grid gap-2">
              <Label htmlFor="streamUrl" className="font-medium">
                Stream URL <span className="text-gray-400 font-normal">(Optional)</span>
              </Label>
              <Input
                id="streamUrl"
                placeholder="e.g., rtsp://example.com/stream"
                value={formData.streamUrl}
                onChange={(e) => setFormData({ ...formData, streamUrl: e.target.value })}
                className="h-10"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSubmit} className="bg-blue-600 hover:bg-blue-700">
              Add Camera
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">Edit Camera</DialogTitle>
            <DialogDescription>Update camera details</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="edit-name" className="font-medium">
                Camera Name
              </Label>
              <Input
                id="edit-name"
                placeholder="e.g., CAM 07"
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
                placeholder="e.g., Nehru Place Junction"
                value={formData.intersection}
                onChange={(e) => setFormData({ ...formData, intersection: e.target.value })}
                className="h-10"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-type" className="font-medium">
                Type
              </Label>
              <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                <SelectTrigger className="h-10">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="CCTV">CCTV</SelectItem>
                  <SelectItem value="PTZ">PTZ</SelectItem>
                  <SelectItem value="Dome">Dome</SelectItem>
                  <SelectItem value="Bullet">Bullet</SelectItem>
                </SelectContent>
              </Select>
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
            <div className="grid gap-2">
              <Label htmlFor="edit-streamUrl" className="font-medium">
                Stream URL <span className="text-gray-400 font-normal">(Optional)</span>
              </Label>
              <Input
                id="edit-streamUrl"
                placeholder="e.g., rtsp://example.com/stream"
                value={formData.streamUrl}
                onChange={(e) => setFormData({ ...formData, streamUrl: e.target.value })}
                className="h-10"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSubmit} className="bg-blue-600 hover:bg-blue-700">
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

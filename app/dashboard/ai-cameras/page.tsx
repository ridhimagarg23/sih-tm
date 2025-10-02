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
  Clock,
  Edit3,
  Check,
  MoveLeft,
  MoveRight,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogFooter, DialogHeader } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"
import { DialogDescription, DialogTitle } from "@radix-ui/react-dialog"
import { useDashboard } from '../../contexts/DashboardContext'
import { LiveIndicator } from '@/components/ui/LiveIndicator'
import { AnimatedValue } from '@/components/ui/AnimatedValue'


const AIcamerasPage = () => {
  const { data } = useDashboard()
  const camerasData = data.cameras
  // const camerasData = [
  //   {
  //     id: "CAM-CP-01",
  //     name: "CAM 01",
  //     intersection: "Connaught Place North",
  //     location: "Central Delhi Hub",
  //     type: "CCTV",
  //     direction: "North-East",
  //     status: "online",
  //     streamUrl: "rtsp://example.com/stream1",
  //     aiDetection: true,
  //     vehicleCount: 45,
  //     ambulanceCount: 2,
  //     twoWheelerCount: 18,
  //     rfidActive: true,
  //   },
  //   {
  //     id: "CAM-CP-02",
  //     name: "CAM 02",
  //     intersection: "Connaught Place South",
  //     location: "Central Delhi Hub",
  //     type: "CCTV",
  //     direction: "South-West",
  //     status: "online",
  //     streamUrl: "rtsp://example.com/stream2",
  //     aiDetection: true,
  //     vehicleCount: 38,
  //     ambulanceCount: 0,
  //     twoWheelerCount: 22,
  //     rfidActive: true,
  //   },
  //   {
  //     id: "CAM-AIIMS-01",
  //     name: "CAM 03",
  //     intersection: "AIIMS Emergency Lane",
  //     location: "Hospital Emergency Zone",
  //     type: "PTZ",
  //     direction: "East",
  //     status: "online",
  //     streamUrl: "rtsp://example.com/stream3",
  //     aiDetection: true,
  //     vehicleCount: 12,
  //     ambulanceCount: 3,
  //     twoWheelerCount: 5,
  //     rfidActive: true,
  //   },
  //   {
  //     id: "CAM-AIIMS-02",
  //     name: "CAM 04",
  //     intersection: "AIIMS Main Gate",
  //     location: "Hospital Emergency Zone",
  //     type: "CCTV",
  //     direction: "West",
  //     status: "online",
  //     streamUrl: "",
  //     aiDetection: true,
  //     vehicleCount: 28,
  //     ambulanceCount: 1,
  //     twoWheelerCount: 15,
  //     rfidActive: true,
  //   },
  //   {
  //     id: "CAM-RG-01",
  //     name: "CAM 05",
  //     intersection: "Rajouri Garden East",
  //     location: "West Delhi Commercial",
  //     type: "CCTV",
  //     direction: "North",
  //     status: "online",
  //     streamUrl: "rtsp://example.com/stream5",
  //     aiDetection: true,
  //     vehicleCount: 52,
  //     ambulanceCount: 0,
  //     twoWheelerCount: 31,
  //     rfidActive: false,
  //   },
  //   {
  //     id: "CAM-RG-02",
  //     name: "CAM 06",
  //     intersection: "Rajouri Garden West",
  //     location: "West Delhi Commercial",
  //     type: "Dome",
  //     direction: "South",
  //     status: "online",
  //     streamUrl: "rtsp://example.com/stream6",
  //     aiDetection: true,
  //     vehicleCount: 41,
  //     ambulanceCount: 0,
  //     twoWheelerCount: 19,
  //     rfidActive: true,
  //   },
  // ]

  const signalViewData = {
    lanes: [
      {
        id: "LANE-1",
        direction1: "North",
        direction2: "South",
        currentSignal: "green",
        signalTimer: 45,
        cameras: [
          {
            id: "CAM-01A",
            status: "online",
            vehicleCount: 28,
            ambulanceCount: 1,
            rfidActive: true,
          },
          {
            id: "CAM-01B",
            status: "online",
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
            id: "CAM-02A",
            status: "online",
            vehicleCount: 42,
            ambulanceCount: 0,
            rfidActive: true,
          },
          {
            id: "CAM-02B",
            status: "online",
            vehicleCount: 38,
            ambulanceCount: 1,
            rfidActive: false,
          },
        ],
      },
    ],
  }

  type CameraFormData = {
    name: string
    intersection: string
    type: string
    direction: string
    streamUrl: string
  }

  const [searchQuery, setSearchQuery] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isViewFeedOpen, setIsViewFeedOpen] = useState(false)
  const [selectedCamera, setSelectedCamera] = useState<(typeof camerasData)[0] | null>(null)
  const [formData, setFormData] = useState<CameraFormData>({
    name: "",
    intersection: "",
    type: "CCTV",
    direction: "North",
    streamUrl: "",
  })

  const [editingTimer, setEditingTimer] = useState<string | null>(null)
  const [timerValue, setTimerValue] = useState<{ [key: string]: number }>({})
  const [laneSignals, setLaneSignals] = useState<{ [key: string]: string }>({
    "LANE-1": signalViewData.lanes[0].currentSignal,
    "LANE-2": signalViewData.lanes[1].currentSignal,
  })
  const [laneTimers, setLaneTimers] = useState<{ [key: string]: number }>({
    "LANE-1": signalViewData.lanes[0].signalTimer,
    "LANE-2": signalViewData.lanes[1].signalTimer,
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

  const handleViewFeed = (camera: (typeof camerasData)[0]) => {
    setSelectedCamera(camera)
    setIsViewFeedOpen(true)
  }

  const handleSubmit = () => {
    console.log("Form submitted:", formData)
    setIsAddDialogOpen(false)
    setIsEditDialogOpen(false)
  }

  const handleSignalClick = (laneId: string, newSignal: string) => {
    setLaneSignals({ ...laneSignals, [laneId]: newSignal })
  }

  const handleOverrideClick = (laneId: string, currentTimer: number) => {
    setEditingTimer(laneId)
    setTimerValue({ ...timerValue, [laneId]: currentTimer })
  }

  const handleTimerSave = (laneId: string) => {
    const newTimer = timerValue[laneId]
    setLaneTimers({ ...laneTimers, [laneId]: newTimer })
    setEditingTimer(null)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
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
                    <span className="text-sm text-gray-700 font-medium">Accuracy</span>
                    <span className="text-sm font-semibold text-gray-900">{camera.detectionAccuracy}</span>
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
                    <span>{data.liveStats.vehicleCounts.cars}</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-blue-100 text-blue-700 text-sm font-semibold px-3 py-1.5 rounded-lg">
                    <Bike className="w-4 h-4" />
                    <span>{data.liveStats.vehicleCounts.bikes}</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-red-100 text-red-700 text-sm font-semibold px-3 py-1.5 rounded-lg">
                    <Ambulance className="w-4 h-4" />
                    <span>{data.liveStats.vehicleCounts.ambulance}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Button
                    size="lg"
                    onClick={() => handleViewFeed(camera)}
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
      <Dialog open={isViewFeedOpen} onOpenChange={setIsViewFeedOpen}>
        <DialogContent className=" overflow-y-auto px-2 py-1"
      style={{ 
      width: "1150px", 
      height: "800px", 
      maxWidth: "none",
      maxHeight: "none" }}>
        
          <div className="space-y-3  mt-5 ml-5 mr-5 ">
            {signalViewData.lanes.map((lane) => (
              <div key={lane.id} className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden">
                <div className="px-6 py-2 border-b border-gray-200 bg-white">
                  <div className="flex items-center justify-center gap-8">
                    <div className="flex items-center gap-2">
                      <MoveLeft className="w-4 h-4 text-gray-700" />
                      <span className="text-sm font-semibold text-gray-900">{lane.direction1}</span>
                    </div>
                    <div className="w-px h-4 bg-gray-300" />
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-gray-900">{lane.direction2}</span>
                      <MoveRight className="w-4 h-4 text-gray-700" />
                    </div>
                  </div>
                </div>

                <div className="p-3">
                  <div className="grid grid-cols-[1fr_auto_1fr] gap-4 items-start">
                    <div className="space-y-2">
                      <div
                        className="relative bg-gray-900 rounded-lg overflow-hidden border border-gray-200"
                        style={{ height: "260px", width: "450px" }}
                      >
                        <video
                          src="/videos/signal1.mp4"
                          autoPlay
                          loop
                          muted
                          playsInline
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex items-center justify-center gap-1.5 flex-wrap">
                        <div className="flex items-center gap-1 bg-blue-50 text-blue-700 text-xs font-medium px-2 py-1 rounded-md border border-blue-200">
                          <Car className="w-3 h-3" />
                          <span>{data.liveStats.vehicleCounts.cars}</span>
                        </div>
                        <div className="flex items-center gap-1 bg-red-50 text-red-700 text-xs font-medium px-2 py-1 rounded-md border border-red-200">
                          <Ambulance className="w-3 h-3" />
                          <span>{data.liveStats.vehicleCounts.ambulance}</span>
                        </div>
                        <div
                          className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-md border ${
                            lane.cameras[0].rfidActive
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                              : "bg-red-50 text-red-700 border-red-200"
                          }`}
                        >
                          <Radio className="w-3 h-3" />
                          <span>RFID {lane.cameras[0].rfidActive ? "Active" : "Inactive"}</span>
                        </div>
                        <div
                          className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-md border ${
                            lane.cameras[0].status === "online"
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                              : "bg-gray-100 text-gray-700 border-gray-200"
                          }`}
                        >
                          <div
                            className={`w-1.5 h-1.5 rounded-full ${
                              lane.cameras[0].status === "online" ? "bg-emerald-500" : "bg-gray-500"
                            }`}
                          />
                          <span>{lane.cameras[0].status === "online" ? "Online" : "Offline"}</span>
                        </div>
                      </div>
                    </div>

                      <div className="flex flex-col items-center justify-center gap-2.5 px-4 mt-9" style={{ height: "180px" }}>
                        <div className="bg-gray-900 rounded-2xl p-2.5 border-2 border-gray-300 shadow-lg">
                          <div className="flex flex-col gap-2">
                            <button
                              onClick={() => handleSignalClick(lane.id, "red")}
                              className={`w-9 h-9 rounded-full transition-all ${
                                laneSignals[lane.id] === "red"
                                  ? "bg-red-500 shadow-lg shadow-red-500/50 scale-110"
                                  : "bg-gray-700 hover:bg-gray-600"
                              } cursor-pointer`}
                              title="Set Red Signal"
                            />
                            <button
                              onClick={() => handleSignalClick(lane.id, "yellow")}
                              className={`w-9 h-9 rounded-full transition-all ${
                                laneSignals[lane.id] === "yellow"
                                  ? "bg-yellow-500 shadow-lg shadow-yellow-500/50 scale-110"
                                  : "bg-gray-700 hover:bg-gray-600"
                              } cursor-pointer`}
                              title="Set Yellow Signal"
                            />
                            <button
                              onClick={() => handleSignalClick(lane.id, "green")}
                              className={`w-9 h-9 rounded-full transition-all ${
                                laneSignals[lane.id] === "green"
                                  ? "bg-emerald-500 shadow-lg shadow-emerald-500/50 scale-110"
                                  : "bg-gray-700 hover:bg-gray-600"
                              } cursor-pointer`}
                              title="Set Green Signal"
                            />
                        </div>
                      </div>

                      <div className="flex flex-col items-center gap-1.5">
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
                              className="w-14 h-7 text-xs text-center border-gray-300"
                            />
                            <Button
                              size="sm"
                              onClick={() => handleTimerSave(lane.id)}
                              className="h-7 px-2 text-xs bg-emerald-600 hover:bg-emerald-700 text-white"
                            >
                              <Check className="w-3 h-3" />
                            </Button>
                          </div>
                        ) : (
                          <>
                            <div className="flex items-center gap-1.5 bg-gray-100 px-2.5 py-1.5 rounded-lg border border-gray-300">
                              <Clock className="w-3.5 h-3.5 text-gray-600" />
                              <span className="text-xs font-mono font-bold text-gray-900">{laneTimers[lane.id]}s</span>
                            </div>
                            <button
                              onClick={() => handleOverrideClick(lane.id, laneTimers[lane.id])}
                              className="text-xs text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1 hover:underline"
                            >
                              <Edit3 className="w-3 h-3" />
                              Override
                            </button>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div
                        className="relative bg-gray-900 rounded-lg overflow-hidden border border-gray-200"
                        style={{ height: "260px", width: "450px" }}
                      >
                        <video
                          src="/videos/signal1.mp4"
                          autoPlay
                          loop
                          muted
                          playsInline
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex items-center justify-center gap-1.5 flex-wrap">
                        <div className="flex items-center gap-1 bg-blue-50 text-blue-700 text-xs font-medium px-2 py-1 rounded-md border border-blue-200">
                          <Car className="w-3 h-3" />
                          <span>{data.liveStats.vehicleCounts.cars}</span>
                        </div>
                        <div className="flex items-center gap-1 bg-red-50 text-red-700 text-xs font-medium px-2 py-1 rounded-md border border-red-200">
                          <Ambulance className="w-3 h-3" />
                          <span>{data.liveStats.vehicleCounts.ambulance}</span>
                        </div>
                        <div
                          className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-md border ${
                            lane.cameras[1].rfidActive
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                              : "bg-red-50 text-red-700 border-red-200"
                          }`}
                        >
                          <Radio className="w-3 h-3" />
                          <span>RFID {lane.cameras[1].rfidActive ? "Active" : "Inactive"}</span>
                        </div>
                        <div
                          className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-md border ${
                            lane.cameras[1].status === "online"
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                              : "bg-gray-100 text-gray-700 border-gray-200"
                          }`}
                        >
                          <div
                            className={`w-1.5 h-1.5 rounded-full ${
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
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default AIcamerasPage

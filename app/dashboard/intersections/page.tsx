"use client"

import type React from "react"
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
  Edit,
  Map,
  Zap,
  Users,
  Signal,
  Bike,
  Plus,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useDashboard } from '../../contexts/DashboardContext'
import { LiveIndicator } from '@/components/ui/LiveIndicator'
import { AnimatedValue } from '@/components/ui/AnimatedValue'

export default function Intersections() {
  const { data } = useDashboard()
  const [searchQuery, setSearchQuery] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [newIntersection, setNewIntersection] = useState({
    name: "",
    location: "",
    longitude: "",
    latitude: "",
    signalMode: "AI",
    numberOfCameras: "4",
  })

  // ONLY DATA CHANGE - Use context if loaded, otherwise use your mock data
  const intersectionsData = data.intersections

  // Filter intersections based on search query
  const filteredIntersections = intersectionsData.filter(
    (intersection) =>
      intersection.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      intersection.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      intersection.id.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  // Helper function to get density color
  const getDensityColor = (density: number) => {
    if (density >= 80) return "text-red-600 bg-red-50 border-red-200"
    if (density >= 60) return "text-orange-600 bg-orange-50 border-orange-200"
    return "text-emerald-600 bg-emerald-50 border-emerald-200"
  }

  // Helper function to get density label
  const getDensityLabel = (density: number) => {
    if (density >= 80) return "High"
    if (density >= 60) return "Medium"
    return "Low"
  }

  const handleAddIntersection = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would typically send data to backend
    console.log("New Intersection:", newIntersection)
    setIsAddDialogOpen(false)
    // Reset form
    setNewIntersection({
      name: "",
      location: "",
      longitude: "",
      latitude: "",
      signalMode: "AI",
      numberOfCameras: "4",
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-slate-50">
      <div className="flex">

        {/* Main Content - Intersection Grid */}
        <main className="flex-1 ml-64 p-8">
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-1">Intersection Management</h1>
                <p className="text-sm text-gray-500">{filteredIntersections.length} intersections monitored</p>
              </div>
              <div className="flex items-center gap-3">
                <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                  <DialogTrigger asChild>
                    <Button className="bg-blue-600 hover:bg-blue-700 text-white gap-2">
                      <Plus className="w-4 h-4" />
                      Add Intersection
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[500px]">
                    <DialogHeader>
                      <DialogTitle>Add New Intersection</DialogTitle>
                      <DialogDescription>
                        Enter the details for the new intersection monitoring point.
                      </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleAddIntersection} className="space-y-4 mt-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Intersection Name</Label>
                        <Input
                          id="name"
                          placeholder="e.g., Connaught Place Central"
                          value={newIntersection.name}
                          onChange={(e) => setNewIntersection({ ...newIntersection, name: e.target.value })}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="location">Location</Label>
                        <Input
                          id="location"
                          placeholder="e.g., Central Delhi Hub"
                          value={newIntersection.location}
                          onChange={(e) => setNewIntersection({ ...newIntersection, location: e.target.value })}
                          required
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="longitude">Longitude</Label>
                          <Input
                            id="longitude"
                            type="number"
                            step="any"
                            placeholder="e.g., 77.2090"
                            value={newIntersection.longitude}
                            onChange={(e) => setNewIntersection({ ...newIntersection, longitude: e.target.value })}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="latitude">Latitude</Label>
                          <Input
                            id="latitude"
                            type="number"
                            step="any"
                            placeholder="e.g., 28.6139"
                            value={newIntersection.latitude}
                            onChange={(e) => setNewIntersection({ ...newIntersection, latitude: e.target.value })}
                            required
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="signalMode">Signal Mode</Label>
                        <Select
                          value={newIntersection.signalMode}
                          onValueChange={(value) => setNewIntersection({ ...newIntersection, signalMode: value })}
                        >
                          <SelectTrigger id="signalMode">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="AI">AI</SelectItem>
                            <SelectItem value="Manual">Manual</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="cameras">Number of Cameras</Label>
                        <Input
                          id="cameras"
                          type="number"
                          min="1"
                          max="8"
                          placeholder="e.g., 4"
                          value={newIntersection.numberOfCameras}
                          onChange={(e) => setNewIntersection({ ...newIntersection, numberOfCameras: e.target.value })}
                          required
                        />
                      </div>
                      <div className="flex gap-3 pt-4">
                        <Button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700">
                          Add Intersection
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setIsAddDialogOpen(false)}
                          className="flex-1"
                        >
                          Cancel
                        </Button>
                      </div>
                    </form>
                  </DialogContent>
                </Dialog>
                

                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-gray-200 shadow-sm">
                  <Zap className="w-4 h-4 text-purple-600" />
                  <span className="text-sm font-medium text-gray-700">
                    {intersectionsData.filter((i) => i.signalMode.includes("AI")).length} AI Active
                  </span>
                </div>
                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-gray-200 shadow-sm">
                  <Users className="w-4 h-4 text-blue-600" />
                  <span className="text-sm font-medium text-gray-700">
                    {intersectionsData.filter((i) => i.signalMode === "Manual").length} Manual
                  </span>
                </div>
              </div>
            </div>

            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 z-10" />
              <Input
                type="text"
                placeholder="Search intersections by name or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-12 text-base bg-white border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all shadow-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 pb-6">
            {filteredIntersections.map((intersection) => (
              <div
                key={intersection.id}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg hover:border-gray-300 transition-all duration-200"
              >
                <div className="p-3">
                  {/* Header with name and location */}
                  <div className="flex items-start gap-2 mb-2.5">
                    <div className="p-1.5">
                      <MapPin className="w-4 h-4 text-gray-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 text-sm mb-0.5 line-clamp-1">{intersection.name}</h3>
                      <p className="text-xs text-gray-500 line-clamp-1">{intersection.location}</p>
                    </div>
                  </div>

                  {/* Stats Grid */}
                  <div className="space-y-1.5 mb-2.5">
                    {/* Signal Mode */}
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-gray-600">Signal Mode</span>
                      <div
                        className={`flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-semibold ${
                          intersection.signalMode.includes("AI")
                            ? "bg-purple-50 text-purple-700 border border-purple-200"
                            : "bg-gray-100 text-gray-700 border border-gray-200"
                        }`}
                      >
                        {intersection.signalMode.includes("AI") ? (
                          <Zap className="w-3 h-3" />
                        ) : (
                          <Signal className="w-3 h-3" />
                        )}
                        {intersection.signalMode.includes("AI") ? "AI" : "Manual"}
                      </div>
                    </div>

                    {/* Traffic Density */}
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-gray-600">Traffic Density</span>
                      <div
                        className={`flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-semibold border ${getDensityColor(
                          intersection.trafficDensity,
                        )}`}
                      >
                        {getDensityLabel(intersection.trafficDensity)} ({intersection.trafficDensity}%)
                      </div>
                    </div>

                    {/* AI Cameras */}
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-gray-600">AI Cameras</span>
                      <div className="flex items-center gap-1 bg-blue-50 text-blue-700 px-2 py-0.5 rounded-md text-xs font-semibold border border-blue-200">
                        <Camera className="w-3 h-3" />
                        {intersection.aiCameras.active}/{intersection.aiCameras.total}
                      </div>
                    </div>

                    {/* RFID Status */}
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-gray-600">RFID Status</span>
                      <div
                        className={`flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-semibold border ${
                          intersection.rfidStatus === "online"
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : "bg-gray-100 text-gray-600 border-gray-200"
                        }`}
                      >
                        <Radio className="w-3 h-3" />
                        {intersection.rfidStatus === "online" ? "Online" : "Offline"}
                      </div>
                    </div>
                  </div>

                  {/* Vehicle Counts */}
                  <div className="flex items-center gap-1.5 mb-2.5 pb-2.5 border-b border-gray-100">
                    <div className="flex items-center gap-1 bg-slate-50 text-slate-700 px-2 py-1 rounded-lg border border-slate-200 flex-1">
                      <Car className="w-3.5 h-3.5" />
                      <span className="text-xs font-semibold">{data.liveStats.vehicleCounts.cars}</span>
                    </div>
                    <div className="flex items-center gap-1 bg-blue-50 text-blue-700 px-2 py-1 rounded-lg border border-blue-200 flex-1">
                      <Bike className="w-3.5 h-3.5" />
                      <span className="text-xs font-semibold">{data.liveStats.vehicleCounts.bikes}</span>
                    </div>
                    <div className="flex items-center gap-1 bg-red-50 text-red-700 px-2 py-1 rounded-lg border border-red-200 flex-1">
                      <Ambulance className="w-3.5 h-3.5" />
                      <span className="text-xs font-semibold">{data.liveStats.vehicleCounts.ambulance}</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-1.5">
                    <Button
                      size="sm"
                      variant="outline"
                      className="w-full h-8 text-xs font-medium border border-gray-300 hover:bg-gray-50 rounded-lg gap-1.5 bg-transparent"
                    >
                      <Camera className="w-3.5 h-3.5" />
                      View Feed
                    </Button>
                    <div className="flex gap-1.5">
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1 h-8 text-xs font-medium border border-gray-300 hover:bg-gray-50 rounded-lg gap-1 bg-transparent"
                      >
                        <Edit className="w-3.5 h-3.5" />
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1 h-8 text-xs font-medium border border-gray-300 hover:bg-gray-50 rounded-lg gap-1 bg-transparent"
                      >
                        <Map className="w-3.5 h-3.5" />
                        Locate
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredIntersections.length === 0 && (
            <div className="text-center py-16 bg-white rounded-xl border-2 border-dashed border-gray-200">
              <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-600 font-medium mb-1">No intersections found</p>
              <p className="text-sm text-gray-400">Try adjusting your search query</p>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

import {
  MapPin,
  Camera,
  AlertTriangle,
  CheckCircle,
  Car,
  Truck,
  Bus,
  Ambulance,
  Clock,
  Radio,
  Zap,
  Activity,
  Settings,
  BarChart3,
  Shield,
  Play,
  Pause,
  RotateCcw,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function TrafficControlCenter() {
  return (

    <div className="min-h-screen bg-gray-50">
      {/* Header
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Smart Traffic Management System </h1>
              <p className="text-sm text-gray-600">AI-Powered Real-time Traffic Management & Emergency Response</p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-green-600">AI System Online</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Clock className="w-4 h-4" />
              <span>Last Update: 11:50:04 AM</span>
            </div>
          </div>
        </div>
      </header> */}

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-gray-200 min-h-[calc(100vh-80px)]">
          <div className="flex flex-col p-4">
            <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">Control Center</h2>
            <nav className=" relative flex flex-col space-y-2">
              <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2 text-blue-600 bg-blue-50 rounded-lg font-medium">
                <BarChart3 className="w-5 h-5" />
                Dashboard
              </Link>
              <Link href="/dashboard/intersections" aria-label="Go to intersections"className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg">
                  <MapPin className="w-5 h-5" />
                  Intersections
              </Link>
              <Link href="/dashboard/ai-cameras" className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg">
                <Camera className="w-5 h-5" />
                AI Cameras
              </Link>
              <Link href="/dashboard/rfid-sensors" className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg">
                <Radio className="w-5 h-5" />
                RFID Sensors
              </Link>
              <Link href="/dashboard/emergency-alerts" className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg">
                <AlertTriangle className="w-5 h-5" />
                Emergency Alerts
                <Badge className="ml-auto bg-red-500 text-white text-xs">0</Badge>
              </Link>
              <Link href="/dashboard/analytics" className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg">
                <Activity className="w-5 h-5" />
                Analytics
              </Link>
              <Link href="/dashboard/dash-settings" className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg">
                <Settings className="w-5 h-5" />
                Settings
              </Link>
              <div className= "bottom-0">
                <hr className="border-gray-300 mb-2 mt-auto" />
                <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-green-600">AI System Online</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                <Clock className="w-4 h-4" />
                <span>Last Update: 11:50:04 AM</span>
                </div>
                <hr className="border-gray-300 mb-4" />
          </div>
              </div>
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        {/* const [dataSource, setDataSource] = useState(0);  // 0 = Sample, 1 = Backend */}
        <main className="flex-1 p-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Active Intersections</p>
                    <p className="text-3xl font-bold text-gray-900">12</p>
                    <p className="text-xs text-gray-500">15 total configured</p>
                  </div>
                  <MapPin className="w-8 h-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">AI Cameras</p>
                    <p className="text-3xl font-bold text-green-600">24/25</p>
                    <p className="text-xs text-gray-500">Online & detecting</p>
                  </div>
                  <Camera className="w-8 h-8 text-green-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">RFID Sensors</p>
                    <p className="text-3xl font-bold text-green-600">18/18</p>
                    <p className="text-xs text-gray-500">Emergency ready</p>
                  </div>
                  <Radio className="w-8 h-8 text-green-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Emergency Alerts</p>
                    <p className="text-3xl font-bold text-green-600">0</p>
                    <p className="text-xs text-gray-500">Active emergencies</p>
                  </div>
                  <Shield className="w-8 h-8 text-green-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">System Status</p>
                    <p className="text-3xl font-bold text-green-600">Optimal</p>
                    <p className="text-xs text-gray-500">AI learning active</p>
                  </div>
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Live Traffic Overview */}
            <div className="xl:col-span-2">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="w-5 h-5" />
                      Live Traffic Overview - AI Adaptive Control
                    </CardTitle>
                    <Badge className="bg-green-100 text-green-700">Auto Mode</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card className="border-green-200 bg-green-50">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="font-semibold text-gray-900">Connaught Place</h3>
                          <Badge className="bg-green-100 text-green-700">active</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">Central Delhi Hub</p>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">AI Mode:</span>
                            <span className="font-medium text-green-600">Adaptive Learning</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Current Phase:</span>
                            <span className="font-medium">North-South Green</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Traffic Density:</span>
                            <span className="font-medium text-orange-600">High (85%)</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">AI Cameras:</span>
                            <div className="flex items-center gap-1">
                              <Camera className="w-4 h-4 text-green-600" />
                              <span className="font-medium">4/4</span>
                            </div>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">RFID Status:</span>
                            <div className="flex items-center gap-1">
                              <Radio className="w-4 h-4 text-green-600" />
                              <span className="font-medium">Online</span>
                            </div>
                          </div>
                          <div className="flex gap-2 mt-3">
                            <Button size="sm" variant="outline" className="h-7 text-xs bg-transparent">
                              <Play className="w-3 h-3 mr-1" />
                              Override
                            </Button>
                            <Button size="sm" variant="outline" className="h-7 text-xs bg-transparent">
                              <Camera className="w-3 h-3 mr-1" />
                              View Feed
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-blue-200 bg-blue-50">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="font-semibold text-gray-900">AIIMS Intersection</h3>
                          <Badge className="bg-blue-100 text-blue-700">priority mode</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">Hospital Emergency Zone</p>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">AI Mode:</span>
                            <span className="font-medium text-blue-600">Emergency Priority</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Current Phase:</span>
                            <span className="font-medium">Emergency Green</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Last Emergency:</span>
                            <span className="font-medium text-blue-600">2 min ago</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">AI Cameras:</span>
                            <div className="flex items-center gap-1">
                              <Camera className="w-4 h-4 text-green-600" />
                              <span className="font-medium">3/3</span>
                            </div>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">RFID Status:</span>
                            <div className="flex items-center gap-1">
                              <Radio className="w-4 h-4 text-green-600" />
                              <span className="font-medium">Active</span>
                            </div>
                          </div>
                          <div className="flex gap-2 mt-3">
                            <Button size="sm" variant="outline" className="h-7 text-xs bg-transparent">
                              <Pause className="w-3 h-3 mr-1" />
                              Manual
                            </Button>
                            <Button size="sm" variant="outline" className="h-7 text-xs bg-transparent">
                              <Camera className="w-3 h-3 mr-1" />
                              View Feed
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-gray-200">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="font-semibold text-gray-900">Rajouri Garden</h3>
                          <Badge className="bg-green-100 text-green-700">active</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">West Delhi Commercial</p>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">AI Mode:</span>
                            <span className="font-medium text-green-600">Flow Optimization</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Current Phase:</span>
                            <span className="font-medium">East-West Green</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Traffic Density:</span>
                            <span className="font-medium text-green-600">Medium (45%)</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">AI Cameras:</span>
                            <div className="flex items-center gap-1">
                              <Camera className="w-4 h-4 text-green-600" />
                              <span className="font-medium">2/2</span>
                            </div>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">RFID Status:</span>
                            <div className="flex items-center gap-1">
                              <Radio className="w-4 h-4 text-green-600" />
                              <span className="font-medium">Online</span>
                            </div>
                          </div>
                          <div className="flex gap-2 mt-3">
                            <Button size="sm" variant="outline" className="h-7 text-xs bg-transparent">
                              <Play className="w-3 h-3 mr-1" />
                              Override
                            </Button>
                            <Button size="sm" variant="outline" className="h-7 text-xs bg-transparent">
                              <Camera className="w-3 h-3 mr-1" />
                              View Feed
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-orange-200 bg-orange-50">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="font-semibold text-gray-900">Chandni Chowk</h3>
                          <Badge className="bg-orange-100 text-orange-700">maintenance</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">Old Delhi Heritage Area</p>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">AI Mode:</span>
                            <span className="font-medium text-orange-600">Manual Override</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Current Phase:</span>
                            <span className="font-medium">Fixed Timer</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Issue:</span>
                            <span className="font-medium text-orange-600">Camera Offline</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">AI Cameras:</span>
                            <div className="flex items-center gap-1">
                              <Camera className="w-4 h-4 text-orange-600" />
                              <span className="font-medium">1/3</span>
                            </div>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">RFID Status:</span>
                            <div className="flex items-center gap-1">
                              <Radio className="w-4 h-4 text-green-600" />
                              <span className="font-medium">Online</span>
                            </div>
                          </div>
                          <div className="flex gap-2 mt-3">
                            <Button size="sm" variant="outline" className="h-7 text-xs bg-transparent">
                              <RotateCcw className="w-3 h-3 mr-1" />
                              Restart
                            </Button>
                            <Button size="sm" variant="outline" className="h-7 text-xs bg-transparent">
                              <Settings className="w-3 h-3 mr-1" />
                              Repair
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>

              <Card className="mt-6">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="w-5 h-5" />
                    AI Vehicle Detection - Live Analytics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <Car className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                      <p className="text-2xl font-bold text-gray-900">1,247</p>
                      <p className="text-sm text-gray-600">Cars Detected</p>
                      <p className="text-xs text-blue-600 mt-1">↑ 12% from avg</p>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                      <Truck className="w-8 h-8 mx-auto mb-2 text-green-600" />
                      <p className="text-2xl font-bold text-gray-900">89</p>
                      <p className="text-sm text-gray-600">Trucks</p>
                      <p className="text-xs text-green-600 mt-1">↓ 5% from avg</p>
                    </div>
                    <div className="text-center p-4 bg-purple-50 rounded-lg border border-purple-200">
                      <Bus className="w-8 h-8 mx-auto mb-2 text-purple-600" />
                      <p className="text-2xl font-bold text-gray-900">156</p>
                      <p className="text-sm text-gray-600">Buses</p>
                      <p className="text-xs text-purple-600 mt-1">→ Normal flow</p>
                    </div>
                    <div className="text-center p-4 bg-red-50 rounded-lg border border-red-200">
                      <Ambulance className="w-8 h-8 mx-auto mb-2 text-red-600" />
                      <p className="text-2xl font-bold text-gray-900">3</p>
                      <p className="text-sm text-gray-600">Emergency</p>
                      <p className="text-xs text-red-600 mt-1">RFID Priority Given</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-green-600">
                    <Shield className="w-5 h-5" />
                    Emergency Response System
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-6">
                    <CheckCircle className="w-12 h-12 mx-auto mb-3 text-green-500" />
                    <p className="font-medium text-gray-900 mb-1">All Clear</p>
                    <p className="text-sm text-gray-600 mb-4">No active emergencies</p>
                    <div className="space-y-2 text-xs text-gray-500">
                      <div className="flex justify-between">
                        <span>Last Emergency:</span>
                        <span>2 min ago (AIIMS)</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Response Time:</span>
                        <span className="text-green-600">8.2 seconds</span>
                      </div>
                      <div className="flex justify-between">
                        <span>RFID Detections Today:</span>
                        <span>47 vehicles</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Camera className="w-5 h-5" />
                    AI Camera Network
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <Camera className="w-5 h-5 text-green-600" />
                          <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full"></div>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">CAM-CP-01</p>
                          <p className="text-sm text-gray-600">Connaught Place North</p>
                        </div>
                      </div>
                      <Badge className="bg-green-100 text-green-700">AI Active</Badge>
                    </div>

                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <Camera className="w-5 h-5 text-green-600" />
                          <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full"></div>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">CAM-AIIMS-02</p>
                          <p className="text-sm text-gray-600">AIIMS Emergency Lane</p>
                        </div>
                      </div>
                      <Badge className="bg-blue-100 text-blue-700">Priority</Badge>
                    </div>

                    <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg border border-orange-200">
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <Camera className="w-5 h-5 text-orange-600" />
                          <div className="absolute -top-1 -right-1 w-2 h-2 bg-orange-500 rounded-full"></div>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">CAM-CC-03</p>
                          <p className="text-sm text-gray-600">Chandni Chowk Main</p>
                        </div>
                      </div>
                      <Badge className="bg-orange-100 text-orange-700">Offline</Badge>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">AI Detection Rate:</span>
                      <span className="font-medium text-green-600">98.7%</span>
                    </div>
                    <div className="flex justify-between text-sm mt-1">
                      <span className="text-gray-600">Processing Latency:</span>
                      <span className="font-medium">45ms avg</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Radio className="w-5 h-5" />
                    RFID Emergency Network
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Active Sensors:</span>
                      <span className="font-medium text-green-600">18/18</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Range Coverage:</span>
                      <span className="font-medium">100m radius</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Detection Speed:</span>
                      <span className="font-medium">Real-time</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Emergency Vehicles:</span>
                      <span className="font-medium text-blue-600">47 registered</span>
                    </div>
                  </div>

                  <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center gap-2 mb-2">
                      <Ambulance className="w-4 h-4 text-red-600" />
                      <span className="text-sm font-medium">Recent Detection</span>
                    </div>
                    <p className="text-xs text-gray-600">Ambulance ID: AMB-DL-2847</p>
                    <p className="text-xs text-gray-600">Location: AIIMS Intersection</p>
                    <p className="text-xs text-gray-600">Priority Given: 2 min ago</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

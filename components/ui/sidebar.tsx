// components/dashboard/sidebar.tsx
import Link from "next/link"
import { Camera, Radio, MapPin, AlertTriangle, Activity, Settings, BarChart3, Clock } from "lucide-react"
import { Badge } from "@/components/ui/badge"
export function DashboardSidebar() {
  const sidebarItems = [
    { href: "/dashboard", icon: BarChart3, label: "Overview" },
    { href: "/dashboard/ai-cameras", icon: Camera, label: "AI Cameras" },
    { href: "/dashboard/rfid-sensors", icon: Radio, label: "RFID Sensors" },
    { href: "/dashboard/intersections", icon: MapPin, label: "Intersections" },
    { href: "/dashboard/emergency-alerts", icon: AlertTriangle, label: "Emergency" }
  ]
  
  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-screen fixed">
          <div className="p-4">
            <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">Control Center</h2>
            <nav className="space-y-2">
              <Link
                href="/dashboard"
                className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-50  rounded-lg"
              >
                <BarChart3 className="w-5 h-5" />
                Dashboard
              </Link>
              <Link
                href="/dashboard/intersections"
                className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-50  rounded-lg"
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
              <Link
                href="/dashboard/rfid-sensors"
                className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-50  rounded-lg"
              >
                <Radio className="w-5 h-5" />
                RFID Sensors
              </Link>
              <Link
                href="/dashboard/emergency-alerts"
                className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-50  rounded-lg"
              >
                <AlertTriangle className="w-5 h-5" />
                Emergency Alerts
                <Badge className="ml-auto bg-red-500 text-white text-xs">0</Badge>
              </Link>
              <Link
                href="/dashboard/analytics"
                className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-50  rounded-lg"
              >
                <Activity className="w-5 h-5" />
                Analytics
              </Link>
              <Link
                href="/dashboard/dash-settings"
                className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-50  rounded-lg"
              >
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
  )
}

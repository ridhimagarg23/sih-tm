"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MonitorSmartphone, Cpu, Database, Network, Camera, Radio, Cloud, Bot } from "lucide-react"

export function TechCards() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {/* Frontend & Visualization */}
      <Card className="transition hover:shadow-lg">
        <CardHeader className="flex flex-row items-center gap-3">
          <MonitorSmartphone className="h-6 w-6 text-primary" aria-hidden="true" />
          <CardTitle className="text-xl">Frontend & Visualization</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          <ul className="grid gap-2">
            <li>
              <strong className="text-foreground">React.js / Next.js</strong> – Interactive authority dashboard
            </li>
            <li>
              <strong className="text-foreground">Power BI</strong> – Real-time analytics & insights
            </li>
            <li>
              <strong className="text-foreground">Mapbox / Leaflet.js</strong> – Map-based intersection views
            </li>
            <li>
              <strong className="text-foreground">SUMO</strong> – Traffic flow simulation & signal logic testing
            </li>
          </ul>
        </CardContent>
      </Card>

      {/* AI & Backend */}
      <Card className="transition hover:shadow-lg">
        <CardHeader className="flex flex-row items-center gap-3">
          <Cpu className="h-6 w-6 text-primary" aria-hidden="true" />
          <CardTitle className="text-xl">AI & Backend</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          <ul className="grid gap-2">
            <li>
              <strong className="text-foreground">Python (Flask / FastAPI)</strong> – AI inference API + traffic logic
            </li>
            <li>
              <strong className="text-foreground">Node.js (optional)</strong> – Real-time WebSocket updates
            </li>
            <li>
              <strong className="text-foreground">YOLOv8 (Ultralytics)</strong> – Vehicle detection
            </li>
            <li>
              <strong className="text-foreground">DeepSORT / ByteTrack</strong> – Vehicle tracking across frames
            </li>
          </ul>
        </CardContent>
      </Card>

      {/* Data Layer */}
      <Card className="transition hover:shadow-lg">
        <CardHeader className="flex flex-row items-center gap-3">
          <Database className="h-6 w-6 text-primary" aria-hidden="true" />
          <CardTitle className="text-xl">Data Layer</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          <ul className="grid gap-2">
            <li>
              <strong className="text-foreground">Azure Cosmos DB</strong> – Stores detection results (class,
              confidence, bbox, timestamp, intersection_id) in JSON; schema‑less and horizontally scalable.
            </li>
          </ul>
        </CardContent>
      </Card>

      {/* Hardware & Infrastructure */}
      <Card className="transition hover:shadow-lg">
        <CardHeader className="flex flex-row items-center gap-3">
          <Network className="h-6 w-6 text-primary" aria-hidden="true" />
          <CardTitle className="text-xl">Hardware & Infrastructure</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          <ul className="grid gap-2">
            <li className="flex items-start gap-2">
              <Camera className="mt-0.5 h-4 w-4 text-primary" />
              <span>
                <strong className="text-foreground">CCTV / IP Cameras</strong> – Traffic video feed at intersections
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Radio className="mt-0.5 h-4 w-4 text-primary" />
              <span>
                <strong className="text-foreground">IoT Sensors</strong> – Traffic density + emergency vehicle RFID
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Bot className="mt-0.5 h-4 w-4 text-primary" />
              <span>
                <strong className="text-foreground">Edge Devices</strong> – Jetson Nano / Raspberry Pi for on‑site
                inference
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Cloud className="mt-0.5 h-4 w-4 text-primary" />
              <span>
                <strong className="text-foreground">Cloud Hosting</strong> – Model hosting, APIs, and database
              </span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}

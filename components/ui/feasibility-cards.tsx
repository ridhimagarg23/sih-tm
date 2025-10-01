"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, Scale, Coins, ShieldAlert, Target } from "lucide-react"

export function FeasibilityCards() {
  return (
    <div className="grid gap-6">
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="transition hover:shadow-lg">
          <CardHeader className="flex flex-row items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-primary" aria-hidden="true" />
            <CardTitle className="text-base">Technical</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            AI video + cameras + RFID for real-time detection; adaptive signals & IoT manage intersections effectively.
          </CardContent>
        </Card>

        <Card className="transition hover:shadow-lg">
          <CardHeader className="flex flex-row items-center gap-2">
            <Coins className="h-5 w-5 text-primary" aria-hidden="true" />
            <CardTitle className="text-base">Economical</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Upfront hardware/server cost offset by fuel savings, fewer delays/accidents, scalable at city level.
          </CardContent>
        </Card>

        <Card className="transition hover:shadow-lg">
          <CardHeader className="flex flex-row items-center gap-2">
            <Scale className="h-5 w-5 text-primary" aria-hidden="true" />
            <CardTitle className="text-base">Legal</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Operate with authorities; encrypt/anonymize data; comply with privacy & road-safety regulations.
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="transition hover:shadow-lg">
          <CardHeader className="flex flex-row items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-primary" aria-hidden="true" />
            <CardTitle className="text-base">Challenges & Risks</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            <ul className="list-disc pl-5 space-y-1">
              <li>Complex integration across AI, RFID, and signal controllers.</li>
              <li>Maintaining real-time accuracy in heavy traffic or bad weather.</li>
              <li>Data privacy and regulatory compliance across jurisdictions.</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="transition hover:shadow-lg">
          <CardHeader className="flex flex-row items-center gap-2">
            <Target className="h-5 w-5 text-primary" aria-hidden="true" />
            <CardTitle className="text-base">Strategies to Overcome</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            <ul className="list-disc pl-5 space-y-1">
              <li>Standardized protocols, modular architecture, staged testing.</li>
              <li>Multi-sensor fusion (cameras/RFID/IoT), periodic calibration.</li>
              <li>Encrypt data, minimize sensitive fields, perform DPIAs, follow local laws.</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default FeasibilityCards

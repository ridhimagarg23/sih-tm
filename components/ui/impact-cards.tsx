"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Clock, Ambulance, Leaf, BarChart3, ShieldCheck, PiggyBank } from "lucide-react"

const benefits = [
  { icon: Clock, title: "Reduced Congestion", desc: "Adaptive signals cut wait times and improve flow." },
  { icon: Ambulance, title: "Faster Emergency Response", desc: "RFID priority builds automatic green corridors." },
  { icon: Leaf, title: "Lower Emissions", desc: "Less idling reduces fuel waste and pollution." },
  { icon: BarChart3, title: "Data-Driven Planning", desc: "Analytics reveal peak hours and bottlenecks." },
  { icon: ShieldCheck, title: "Safety Improvements", desc: "Accident and congestion alerts enable quick action." },
  { icon: PiggyBank, title: "Cost Savings", desc: "Optimized flow reduces fuel and operational costs." },
]

export function ImpactCards() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
      {benefits.map((b) => (
        <Card key={b.title} className="transition hover:shadow-lg">
          <CardHeader className="flex flex-row items-center gap-2">
            <b.icon className="h-5 w-5 text-primary" aria-hidden="true" />
            <CardTitle className="text-base">{b.title}</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">{b.desc}</CardContent>
        </Card>
      ))}
    </div>
  )
}

export default ImpactCards

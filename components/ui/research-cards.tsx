"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ExternalLink } from "lucide-react"

const refs = [
  { title: "Adaptive Traffic Signal Control with Deep RL", href: "https://arxiv.org/abs/1705.02755" },
  {
    title: "EVPS Trial in Kerala (Times of India)",
    href: "https://timesofindia.indiatimes.com/city/thiruvananthapuram/emergency-vehicles-no-longer-stuck-at-signals-evps-trial-succeeds-on-nh-66/articleshow/123081252.cms",
  },
  {
    title: "Traffic Monitoring & Signal Control using RFID",
    href: "https://www.ijraset.com/research-paper/traffic-monitoring-and-signal-controlling-using-rfid-for-emegency-vehicles",
  },
  { title: "Dynamic RFID Identification in Urban Traffic", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7436033/" },
  {
    title: "Emergency Vehicle Priority Based on Visual Sensing",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5134551/",
  },
]

export function ResearchCards() {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {refs.map((r) => (
        <Card key={r.href} className="transition hover:shadow-lg">
          <CardHeader className="flex items-center justify-between gap-2">
            <CardTitle className="text-base">{r.title}</CardTitle>
            <Link
              href={r.href}
              target="_blank"
              className="inline-flex items-center text-sm text-primary hover:underline"
            >
              Open <ExternalLink className="ml-1 h-4 w-4" aria-hidden="true" />
            </Link>
          </CardHeader>
          <CardContent className="sr-only">{r.href}</CardContent>
        </Card>
      ))}
    </div>
  )
}

export default ResearchCards

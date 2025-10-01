// import React from "react";
// import Link from "next/link";

// export default function MainPage() {
//   return (
//     <main className="min-h-screen flex flex-col items-center justify-center bg-black p-4">
//       <h1 className="text-3xl font-bold mb-6">Welcome to the Main Page</h1>
//       <Link
//         href="/dashboard"
//         className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
//       >
//         Go to Dashboard
//       </Link>
//     </main>
//   );
// }
import { SiteNavbar } from "@/components/ui/site-navbar"
import { Hero } from "@/components/ui/hero"
import { Section } from "@/components/ui/section"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Camera, Ambulance, Gauge, LayoutDashboard, Hand, AlertTriangle, BarChart3, Leaf } from "lucide-react"
import { TechCards } from "@/components/ui/tech-cards"
import { SiteFooter } from "@/components/ui/site-footer"
import { FeasibilityCards } from "@/components/ui/feasibility-cards"
import { ImpactCards } from "@/components/ui/impact-cards"
import { ResearchCards } from "@/components/ui/research-cards"

export default function Page() {
  return (
    <>
      <main>
        <Hero />

        <Section
          id="about"
          title="Problem and Solution"
          subtitle="Clear challenges at intersections and a practical AI-first solution."
        >
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="mb-2 text-lg font-semibold">Problem</h3>
              <ul className="list-disc pl-5">
                <li>Traffic congestion at intersections causes long delays, fuel wastage, and pollution.</li>
                <li>
                  Ambulances and other emergency vehicles face critical delays due to absence of priority-based signal
                  systems.
                </li>
                <li>Fixed-timer lights can’t adapt to real-time traffic.</li>
                <li>No centralized dashboard for effective monitoring.</li>
              </ul>
            </div>
            <div>
              <h3 className="mb-2 text-lg font-semibold">Solution</h3>
              <ul className="list-disc pl-5">
                <li>AI-driven cameras &amp; RFID sense traffic in real time.</li>
                <li>Detect ambulances and fire trucks with RFID sensors and give them automatic green signals.</li>
                <li>Change traffic lights based on the number of vehicles on each road.</li>
                <li>Provide one dashboard for authorities to watch and control all signals.</li>
              </ul>
            </div>
          </div>
        </Section>

        <Section
          id="features"
          title="Key Features"
          subtitle="End-to-end capabilities for safer, faster, cleaner roads."
        >
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="transition hover:shadow-lg">
              <CardHeader className="flex flex-row items-center gap-3">
                <Camera className="h-5 w-5 text-primary" aria-hidden="true" />
                <CardTitle className="text-base">Real-time Vehicle Detection</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Monitors live traffic using AI and cameras.
              </CardContent>
            </Card>

            <Card className="transition hover:shadow-lg">
              <CardHeader className="flex flex-row items-center gap-3">
                <Ambulance className="h-5 w-5 text-primary" aria-hidden="true" />
                <CardTitle className="text-base">RFID Emergency Priority</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Grants automatic green signals to ambulances and fire trucks.
              </CardContent>
            </Card>

            <Card className="transition hover:shadow-lg">
              <CardHeader className="flex flex-row items-center gap-3">
                <Gauge className="h-5 w-5 text-primary" aria-hidden="true" />
                <CardTitle className="text-base">Adaptive Traffic Signals</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Adjusts lights dynamically based on traffic flow.
              </CardContent>
            </Card>

            <Card className="transition hover:shadow-lg">
              <CardHeader className="flex flex-row items-center gap-3">
                <LayoutDashboard className="h-5 w-5 text-primary" aria-hidden="true" />
                <CardTitle className="text-base">Centralized Dashboard</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Authorities can monitor and control intersections.
              </CardContent>
            </Card>

            <Card className="transition hover:shadow-lg">
              <CardHeader className="flex flex-row items-center gap-3">
                <Hand className="h-5 w-5 text-primary" aria-hidden="true" />
                <CardTitle className="text-base">Manual Override</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Emergency control when human intervention is needed.
              </CardContent>
            </Card>

            <Card className="transition hover:shadow-lg">
              <CardHeader className="flex flex-row items-center gap-3">
                <AlertTriangle className="h-5 w-5 text-primary" aria-hidden="true" />
                <CardTitle className="text-base">Accident & Congestion Alerts</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Notifies authorities for rapid response.
              </CardContent>
            </Card>

            <Card className="transition hover:shadow-lg">
              <CardHeader className="flex flex-row items-center gap-3">
                <BarChart3 className="h-5 w-5 text-primary" aria-hidden="true" />
                <CardTitle className="text-base">Data Analytics</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Tracks patterns for planning and optimization.
              </CardContent>
            </Card>

            <Card className="transition hover:shadow-lg">
              <CardHeader className="flex flex-row items-center gap-3">
                <Leaf className="h-5 w-5 text-primary" aria-hidden="true" />
                <CardTitle className="text-base">Environment-friendly</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Reduces fuel waste and pollution via smarter signals.
              </CardContent>
            </Card>
          </div>
        </Section>

        <Section
          id="technical"
          title="Technical Approach"
          subtitle="AI, RFID, and IoT working together with adaptive control."
        >
          <p className="mb-6">
            Multi‑sensor fusion (AI video analytics, RFID emergency tags, and IoT counters) drives an adaptive signal
            controller. Emergency vehicles receive priority phases automatically; normal phases are optimized based on
            real‑time demand. Data flows to a centralized panel for monitoring, overrides, and analytics.
          </p>
          <TechCards />
        </Section>

        <Section
          id="feasibility"
          title="Feasibility and Viability"
          subtitle="Practical to implement, economically sound, and compliant."
        >
          <FeasibilityCards />
        </Section>

        <Section
          id="impact"
          title="Impact and Benefits"
          subtitle="Better traffic flow, safer roads, and lower emissions."
        >
          <ImpactCards />
        </Section>

        <Section
          id="research"
          title="Research and References"
          subtitle="Foundational work and real-world case studies."
        >
          <ResearchCards />
        </Section>

        <Section id="contact" title="Contact" subtitle="Reach out for collaboration, pilots, or feedback.">
          <div className="grid gap-6 md:grid-cols-3">
            <Card className="transition hover:shadow-lg">
              <CardHeader>
                <CardTitle className="text-base">Email</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <a className="underline" href="mailto:fastandcurious@sih.example">
                  fastandcurious@sih.example
                </a>
                <p className="mt-2 text-muted-foreground">We usually reply within 24 hours.</p>
              </CardContent>
            </Card>
            <Card className="transition hover:shadow-lg">
              <CardHeader>
                <CardTitle className="text-base">Presentation</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <a className="underline" href="/downloads/sih-2025-smart-traffic.pptx" download>
                  Download PPT
                </a>
                <p className="mt-2 text-muted-foreground">Title page, approach, feasibility, impact, and references.</p>
              </CardContent>
            </Card>
            <Card className="transition hover:shadow-lg">
              <CardHeader>
                <CardTitle className="text-base">Collaboration</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Interested in pilots or integrations with city traffic authorities and EMS? Let’s talk.
              </CardContent>
            </Card>
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  )
}

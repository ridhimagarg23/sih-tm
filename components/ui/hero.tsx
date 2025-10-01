"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative isolate">
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-background to-secondary/40"
        aria-hidden="true"
      />
      <div className="mx-auto flex max-w-8xl flex-col gap-8 px-4 py-5 sm:px-6 md:flex-row md:items-center md:py-5 ml-5">
        <div className="flex-1 mb-5">
          <img
            src="/images/sih-2025-logo.png"
            alt="Smart India Hackathon 2025 official logo"
            className="h-8 w-auto mb-2 md:h-10 md:mb-3"
          />
          <p className="text-xs font-semibold tracking-wide text-muted-foreground md:text-sm">
            SMART INDIA HACKATHON 2025
          </p>
          <h1 className="mt-2 text-balance text-3xl font-bold leading-tight md:text-5xl">
            Smart Traffic Management System for Urban Congestion
          </h1>
          <ul className="mt-4 grid gap-2 text-sm text-muted-foreground md:text-base">
            <li>
              <strong>Problem Statement ID:</strong> 25050
            </li>
            <li>
              <strong>Theme:</strong> Transportation & Logistics
            </li>
            <li>
              <strong>PS Category:</strong> Software
            </li>
            <li>
              <strong>Team ID:</strong> TBD
            </li>
            <li>
              <strong>Team Name:</strong> Fast &amp; Curious
            </li>
          </ul>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/dashboard" aria-label="Go to dashboard">
              <Button size="lg" className="min-w-44">
                Go To Dashboard
              </Button>
            </Link>
            <a href="/downloads/sih-2025-smart-traffic.pptx" download aria-label="Download presentation PPT">
              <Button size="lg" variant="outline" className="min-w-44 bg-transparent">
                Download PPT
              </Button>
            </a>
          </div>
        </div>

        <div className="flex-1 justify-right">
          <div className="relative overflow-hidden rounded-xl border bg-card p-4 shadow-sm w-8/10 ml-auto block mr-5">
            <img
              src="/images/ai-traffic-management-dashboard-with-roads-and-sma.jpg"
              alt="Conceptual AI-powered traffic management dashboard preview"
              className=" image-right h-120 w-full rounded-md"
            />
            <div className="mt-3 text-center text-xs text-muted-foreground">
              Concept preview: AI-driven cameras, RFID, adaptive signals, and centralized monitoring.
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

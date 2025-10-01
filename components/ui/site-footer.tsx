"use client"

import Link from "next/link"
import { Mail, LinkIcon } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto max-w-8xl px-4 py-10 sm:px-6 mr-5 ml-5">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="text-lg font-semibold">AI Traffic Management</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Smart, adaptive and emergency‑aware traffic signal management for urban intersections.
            </p>
          </div>

          <nav aria-label="Footer" className="grid gap-2 text-sm">
            <Link href="#about" className="hover:underline">
              About
            </Link>
            <Link href="#features" className="hover:underline">
              Features
            </Link>
            <Link href="#technical" className="hover:underline">
              Technical Approach
            </Link>
            <Link href="#research" className="hover:underline">
              Research
            </Link>
            <Link href="#contact" className="hover:underline">
              Contact
            </Link>
          </nav>

          <div className="grid gap-2 text-sm">
            <a href="mailto:fastandcurious@sih.example" className="inline-flex items-center gap-2 hover:underline">
              <Mail className="h-4 w-4" aria-hidden="true" /> fastandcurious@sih.example
            </a>
            <a
              href="/downloads/sih-2025-smart-traffic.pptx"
              download
              className="inline-flex items-center gap-2 hover:underline"
            >
              <LinkIcon className="h-4 w-4" aria-hidden="true" /> Download PPT
            </a>
          </div>
        </div>

        <div className="mt-8 text-xs text-muted-foreground">
          © {new Date().getFullYear()} Fast &amp; Curious — Smart India Hackathon 2025, Problem Statement ID 25050.
        </div>
      </div>
    </footer>
  )
}

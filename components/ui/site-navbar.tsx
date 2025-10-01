"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navItems = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "About", href: "#about" },
  { label: "Features", href: "#features" },
  { label: "Technical", href: "#technical" },
  { label: "Research", href: "#research" },
  { label: "Contact", href: "#contact" },
]

export function SiteNavbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-8xl items-center justify-between px-4 sm:px-6 mr-5 ml-5">
        <Link href="/" className="flex items-center gap-2">
          <img src="/images/traffic-logo.jpg" alt="Project Logo" className="h-7 w-7" />
          <span className="font-semibold tracking-tight">AI Traffic Management</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn("rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground")}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="md:hidden">
          <Button
            variant="outline"
            size="sm"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((p) => !p)}
          >
            {open ? "Close" : "Menu"}
          </Button>
        </div>
      </div>

      <div id="mobile-menu" className={cn("md:hidden border-t", open ? "block" : "hidden")}>
        <nav className="mx-auto flex max-w-6xl flex-col px-4 py-2 sm:px-6" aria-label="Mobile">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}

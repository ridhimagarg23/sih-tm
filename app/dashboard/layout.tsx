// app/dashboard/layout.tsx
import { DashboardSidebar } from "@/components/ui/sidebar"
import { DashboardProvider } from '../contexts/DashboardContext'

interface DashboardLayoutProps {
  children: React.ReactNode
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <DashboardProvider>
      <div>
          <main className="flex overflow-y-auto">
            <DashboardSidebar />
            {children}
          </main>
        </div>
      </DashboardProvider>
  )
}

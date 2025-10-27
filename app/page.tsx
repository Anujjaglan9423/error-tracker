"use client"

import { AppProvider } from "@/lib/context"
import { Sidebar } from "@/components/sidebar"
import { ProjectOverview } from "@/components/project-overview"
import { ModuleDetail } from "@/components/module-detail"
import { useAppContext } from "@/lib/context"

function PageContent() {
  const { selectedModuleId } = useAppContext()

  return (
    <main className="flex-1 overflow-auto">
      <div className="p-8">{selectedModuleId ? <ModuleDetail /> : <ProjectOverview />}</div>
    </main>
  )
}

export default function Home() {
  return (
    <AppProvider>
      <div className="flex h-screen bg-background">
        <Sidebar />
        <PageContent />
      </div>
    </AppProvider>
  )
}

"use client"

import { useBugTracker } from "@/context/BugTrackerContext"
import ProjectView from "./views/ProjectView"
import ModuleView from "./views/ModuleView"
import EmptyState from "./EmptyState"

export default function Dashboard() {
  const { currentProject, currentModule } = useBugTracker()

  if (!currentProject) {
    return <EmptyState />
  }

  if (currentModule) {
    return <ModuleView />
  }

  return <ProjectView />
}

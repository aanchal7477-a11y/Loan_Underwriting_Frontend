// utils/storage.ts
import type { Application } from "@/types"

export function getApplicationsFromStorage(): Application[] {
  if (typeof window === "undefined") return []
  const stored = localStorage.getItem("newApplications")
  return stored ? JSON.parse(stored) : []
}

export function saveApplicationsToStorage(apps: Application[]) {
  localStorage.setItem("newApplications", JSON.stringify(apps))
}

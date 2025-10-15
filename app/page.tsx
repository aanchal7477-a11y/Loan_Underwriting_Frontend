"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Plus, CheckCircle, X } from "lucide-react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Stepper } from "@mantine/core"
import { ApplicationsTable } from "@/components/loan/applications-table"
import '@mantine/core/styles.css'
import { getApplicationsFromStorage } from "@/utils/storage"

export interface Application {
  id: string
  applicant: string
  loanType: string
  amount: string
  status: string
  statusColor: string
  decision? : string
  approvalStages: Array<{
    stage: string
    completed: boolean
    approver: string | null
    date: string | null
    time: string | null
  }>
}

export default function Dashboard() {
  const [applications, setApplications] = useState<Application[]>([])
  const [selectedApplication, setSelectedApplication] = useState<Application | null>(null)
  const [showSuccessBanner, setShowSuccessBanner] = useState(false)
  const searchParams = useSearchParams()

  // Initial + listen to storage updates
  useEffect(() => {
    setApplications(getApplicationsFromStorage())
    const apps = getApplicationsFromStorage()
    if (apps.length > 0) setSelectedApplication(apps[0])

    function handleUpdate() {
      const updated = getApplicationsFromStorage()
      setApplications(updated)
      if (updated.length > 0) setSelectedApplication(updated[0])
    }

    window.addEventListener("applications:updated", handleUpdate)
    return () => window.removeEventListener("applications:updated", handleUpdate)
  }, [])

  // Success banner
  useEffect(() => {
    const success = searchParams.get("success")
    if (success === "true") {
      const updated = getApplicationsFromStorage()
      setApplications(updated)
      if (updated.length > 0) setSelectedApplication(updated[0])
      setShowSuccessBanner(true)
      window.history.replaceState({}, "", "/")
    }
  }, [searchParams])

  const currentStepIndex =
    selectedApplication?.approvalStages.filter(stage => stage.completed).length ?? 0

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">Loan Applications</h1>
          <Link href="/create-application">
            <Button className="bg-blue-600 hover:bg-blue-700 shadow-sm">
              <Plus className="w-4 h-4 mr-2" />
              Create New Application
            </Button>
          </Link>
        </div>

        {/* Success Banner */}
        {showSuccessBanner && (
          <Alert className="bg-green-50 border-green-200 shadow-sm rounded-lg">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-800 flex items-center justify-between w-full">
              <span className="font-medium">✅ Application created successfully!</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowSuccessBanner(false)}
                className="text-green-600 hover:text-green-700 p-1"
              >
                <X className="h-4 w-4" />
              </Button>
            </AlertDescription>
          </Alert>
        )}

        {/* Application Progress */}
        {selectedApplication && (
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Application Progress</h2>
            <Stepper
              active={currentStepIndex}
              className="mb-2"
              breakpoint="sm"
              allowNextStepsSelect={false}
            >
              {selectedApplication.approvalStages.map((stage, index) => (
                <Stepper.Step
                  key={index}
                  label={`Step ${index + 1}`}
                  description={stage.stage}
                  completed={stage.completed}
                />
              ))}
            </Stepper>
          </div>
        )}

        {/* Applications Table Section */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">All Applications</h2>
          <ApplicationsTable
            applications={applications}
            selectedApplication={selectedApplication ?? undefined}
            onApplicationSelect={setSelectedApplication}
          />
        </div>
      </div>
    </div>
  )
}

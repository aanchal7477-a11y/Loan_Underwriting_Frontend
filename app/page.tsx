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
  import MainHeader from "@/components/MainHeader"
  import MainFooter from "@/components/MainFooter"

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
      <div className="min-h-screen flex flex-col bg-gray-50 ">
        <MainHeader />
        <div className="max-w-7xl m-2 mx-5 flex-1 space-y-8">
          {/* Page Header */}
          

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
{/* Application Progress */}
{selectedApplication && (
  <div className="bg-gray-50 rounded-xl border p-3 mb-6 shadow-sm">
    <h2 className="text-base font-medium text-gray-500 mb-2">Application Progress</h2>
    <Stepper
      active={currentStepIndex}
      className="mb-2"
      breakpoint="sm"
      allowNextStepsSelect={false}
      styles={{
        step: {
          label: {
            fontSize: '0.75rem', // smaller font
            color: '#6b7280',    // gray-500
          },
          description: {
            fontSize: '0.75rem',
            color: '#9ca3af',    // gray-400
          },
        },
        separator: {
          backgroundColor: '#d1d5db', // gray-300
        },
        stepIcon: {
          borderColor: '#d1d5db',
          '&[data-completed]': {
            backgroundColor: '#a3bffa', // muted blue instead of bright
          },
        },
      }}
    >
      {selectedApplication.approvalStages.map((stage, index) => (
        <Stepper.Step
          key={index}
          label={``} // hide step number
          description={stage.stage}
          completed={stage.completed}
        />
      ))}
    </Stepper>
  </div>
)}


{/* Applications Table Section */}
{/* <div className="bg-white rounded-xl shadow-lg border p-6"> */}
  <h2 className="text-xl font-bold text-gray-600 mb-4 ">Application History</h2>
  <ApplicationsTable
    applications={applications}
    selectedApplication={selectedApplication ?? undefined}
    onApplicationSelect={setSelectedApplication}
  />
{/* </div> */}

        </div>
        <MainFooter />
      </div>
    )
  }

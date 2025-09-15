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

interface Application {
  id: string
  applicant: string
  loanType: string
  amount: string
  status: string
  statusColor: string
  approvalStages: Array<{
    stage: string
    completed: boolean
    approver: string | null
    date: string | null
    time: string | null
  }>
}

const mockApplications: Application[] = [
  {
    id: "#6789",
    applicant: "Emily Hemphill",
    loanType: "Personal Loan",
    amount: "$80,000",
    status: "Documents Pending",
    statusColor: "bg-orange-500",
    approvalStages: [
      { stage: "Approval Initiated", completed: true, approver: "Billy Hemphill", date: "18-03-2019", time: "11:01" },
      { stage: "Process", completed: true, approver: "Sarah Johnson", date: "19-03-2019", time: "14:30" },
      { stage: "Qualify", completed: false, approver: null, date: null, time: null },
      { stage: "Final Step", completed: false, approver: null, date: null, time: null },
    ],
  },
  {
    id: "#6788",
    applicant: "Connor Holmes",
    loanType: "Business Loan",
    amount: "$250,000",
    status: "Documents Pending",
    statusColor: "bg-orange-500",
    approvalStages: [
      { stage: "Approval Initiated", completed: true, approver: "Mike Wilson", date: "15-03-2019", time: "09:15" },
      { stage: "Process", completed: false, approver: null, date: null, time: null },
      { stage: "Qualify", completed: false, approver: null, date: null, time: null },
      { stage: "Final Step", completed: false, approver: null, date: null, time: null },
    ],
  },
  {
    id: "#6787",
    applicant: "Andy Jacobs",
    loanType: "Home Loan",
    amount: "$Approved",
    status: "Approved",
    statusColor: "bg-green-500",
    approvalStages: [
      { stage: "Approval Initiated", completed: true, approver: "Billy Hemphill", date: "18-03-2019", time: "11:01" },
      { stage: "Process", completed: true, approver: "Sarah Johnson", date: "19-03-2019", time: "14:30" },
      { stage: "Qualify", completed: true, approver: "Andy Jacobs", date: "18-03-2020", time: "11:07" },
      { stage: "Final Step", completed: true, approver: "John Smith", date: "20-03-2020", time: "16:45" },
    ],
  },
]

export default function Dashboard() {
  const [selectedApplication, setSelectedApplication] = useState(mockApplications[0])
  const [showSuccessBanner, setShowSuccessBanner] = useState(false)
  const searchParams = useSearchParams()

  useEffect(() => {
    const success = searchParams.get("success")
    if (success === "true") {
      setShowSuccessBanner(true)
      window.history.replaceState({}, "", "/")
    }
  }, [searchParams])

  const currentStepIndex = selectedApplication.approvalStages.filter(stage => stage.completed).length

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

        {/* Applications Table Section */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">All Applications</h2>
          <ApplicationsTable
            applications={mockApplications}
            selectedApplication={selectedApplication}
            onApplicationSelect={setSelectedApplication}
          />
        </div>
      </div>
    </div>
  )
}

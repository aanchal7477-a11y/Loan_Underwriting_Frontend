"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Stepper } from "@mantine/core"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowLeft, CheckCircle, Plus } from "lucide-react"

import "@mantine/core/styles.css"
import { getApplicationsFromStorage, saveApplicationsToStorage } from "@/utils/storage"
import type { Application } from "@/app/Dashboard"  // adjust import path if needed
import MainHeader from "@/components/MainHeader"
import MainFooter from "@/components/MainFooter"

// ----------------- Types -----------------
type FileMap = {
  application: File | null
  bank: File | null
  paystub: File | null
  tax: File | null
  id: File | null
}

// ----------------- Step 1: Application Form -----------------
function ApplicationFormStep({
  formData,
  onInputChange,
  onNext,
  isValid,
}: {
  formData: { applicationName: string; loanAmount: string }
  onInputChange: (field: string, value: string) => void
  onNext: () => void
  isValid: boolean
}) {
  return (
    <Card className="max-w-2xl mx-auto shadow-md border rounded-xl">
      <CardHeader>
        <CardTitle className="text-2xl text-center font-semibold text-gray-800">
          Application Details
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="applicationName" className="font-medium text-gray-700">
            Applicant Name
          </Label>
          <Input
            id="applicationName"
            type="text"
            placeholder="Enter applicant name"
            value={formData.applicationName}
            onChange={(e) => onInputChange("applicationName", e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="loanAmount" className="font-medium text-gray-700">
            Loan Amount
          </Label>
          <Input
            id="loanAmount"
            type="number"
            placeholder="Enter loan amount"
            value={formData.loanAmount}
            onChange={(e) => onInputChange("loanAmount", e.target.value)}
          />
        </div>

        <Button
          onClick={onNext}
          disabled={!isValid}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white font-semibold"
        >
          Create Application
        </Button>
      </CardContent>
    </Card>
  )
}

// ----------------- Step 2: Document Upload -----------------
function DocumentUploadStep({
  uploadedFiles,
  onFileUpload,
  onFinish,
}: {
  uploadedFiles: FileMap
  onFileUpload: (key: keyof FileMap, file: File) => void
  onFinish: () => void
}) {
  const isComplete =
    uploadedFiles.application &&
    uploadedFiles.bank &&
    uploadedFiles.paystub &&
    uploadedFiles.tax &&
    uploadedFiles.id

  function handleFileChange(key: keyof FileMap, files: FileList | null) {
    if (!files || files.length === 0) return
    onFileUpload(key, files[0])
  }

  const docs = [
    { key: "application", label: "Application Form" },
    { key: "bank", label: "Bank Statement" },
    { key: "paystub", label: "Pay Stub" },
    { key: "tax", label: "Tax Return" },
    { key: "id", label: "ID Proof" },
  ] as const

  return (
    <Card className="max-w-3xl mx-auto shadow-lg border rounded-xl p-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Upload Documents</h2>
        <p className="text-gray-500">Upload all required files (PDF only).</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-1">
        {docs.map((doc) => {
          const file = uploadedFiles[doc.key]
          return (
            <div key={doc.key} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg border border-gray-200 hover:border-blue-400 transition-colors">
              <div className="flex flex-col">
                <span className="font-medium text-gray-700">{doc.label}</span>
                {file && (
                  <span className="text-sm text-green-600 flex items-center gap-1 mt-1">
                    <CheckCircle className="w-4 h-4" /> {file.name}
                  </span>
                )}
              </div>
              <label
                htmlFor={doc.key}
                className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white text-sm px-3 py-1 rounded-md font-semibold"
              >
                {file ? "Change" : "Upload"}
                <input
                  id={doc.key}
                  type="file"
                  accept="application/pdf"
                  className="hidden"
                  onChange={(e) => handleFileChange(doc.key, e.target.files)}
                />
              </label>
            </div>
          )
        })}
      </div>

      <Button
        onClick={onFinish}
        disabled={!isComplete}
        className="w-full mt-6 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-500 text-white font-semibold py-3"
      >
        {isComplete ? "Upload all documents" : "Upload all documents to continue"}
      </Button>
    </Card>
  )
}


// ----------------- Main Page -----------------
export default function CreateApplication() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({ applicationName: "", loanAmount: "" })
  const [uploadedFiles, setUploadedFiles] = useState<Partial<FileMap>>({})

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleCreateApplication = () => {
    if (formData.applicationName && formData.loanAmount) {
      setCurrentStep(2)
    }
  }

  const handleFileUpload = (key: keyof FileMap, file: File) => {
    setUploadedFiles((prev) => ({ ...prev, [key]: file }))
  }

  const handleFinish = async () => {
    const newApplication: Application = {
      id: `#${Math.floor(1000 + Math.random() * 9000)}`,
      applicant: formData.applicationName,
      loanType: "Personal Loan",
      amount: `$${formData.loanAmount}`,
      status: "Documents Pending",
      statusColor: "bg-orange-500",
      approvalStages: [
        { stage: "Approval Initiated", completed: true, approver: "System", date: new Date().toLocaleDateString(), time: new Date().toLocaleTimeString() },
        { stage: "Process", completed: false, approver: null, date: null, time: null },
        { stage: "Qualify", completed: false, approver: null, date: null, time: null },
        { stage: "Final Step", completed: false, approver: null, date: null, time: null },
      ],
    }

    // Save in localStorage
    const existing = getApplicationsFromStorage()
    const updated = [newApplication, ...existing]
    saveApplicationsToStorage(updated)

    // Redirect immediately
    router.push("/?success=true")

    // Background upload
    submitApplication(newApplication.id, uploadedFiles as FileMap)
  }

  async function submitApplication(appId: string, files: FileMap) {
    try {
      const newform = new FormData()
      newform.append("application_pdf", files.application as File)
      newform.append("bank_statement_pdf", files.bank as File)
      newform.append("pay_stub_pdf", files.paystub as File)
      newform.append("tax_return_pdf", files.tax as File)
      newform.append("id_proof_pdf", files.id as File)
      // ✅ Convert number to string before appending
      newform.append("declared_amount", String(formData.loanAmount))

      const res = await fetch("http://localhost:8000/underwrite", {
        method: "POST",
        body: newform,
      })

      if (!res.ok) throw new Error("Upload failed")

      // const result = JSON.parse(await res.json())
      const result = await res.json()
      
      // console.log(JSON.parse(result))
      
      const decision = result?.decision.trim() || "pending"
      const approvalStages = result?.stages || []
      
      console.log("result",result)
      // Update localStorage
      const apps = getApplicationsFromStorage()
      const updated = apps.map(app =>
        app.id === appId
          ? {
              ...app,
              status: decision,
              statusColor:
                decision.toLowerCase() === "approved"
                  ? "bg-green-500"
                  :  "bg-red-500",
                approvalStages,
            }
          : app
      )
      saveApplicationsToStorage(updated)

      // Tell dashboard
      window.dispatchEvent(new Event("applications:updated"))

      return decision
    } catch (err) {
      console.error("File submission failed:", err)
      return "failed"
    }
  }

  const isStep1Valid =
    formData.applicationName.trim() !== "" && formData.loanAmount.trim() !== ""

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* header */}
      <div className="bg-sidebar  overflow-hidden bg-blue-500 border-b border-gray-300 p-2 px-4 flex items-center justify-between sticky top-0 z-50">
      {/* Sidebar Title */}
      <h1 className="text-3xl font-bold text-gray-900">Loan Applications</h1>
          <Link href="/">
            <Button className="bg-blue-600 hover:bg-blue-700 shadow-sm">
              {/* <Plus className="w-4 h-4 mr-2" /> */}
              Dashboard
            </Button>
          </Link>
     
    </div>
    <div className=" flex-1 pt-3">
        <div className="max-w-5xl mx-auto space-y-8">


        {/* Stepper */}
        <div className="bg-white shadow-sm rounded-lg p-6 border">
          <Stepper active={currentStep - 1} size="sm" allowNextStepsSelect={false}>
            <Stepper.Step label="Step 1" description="Application Details" />
            <Stepper.Step label="Step 2" description="Upload Documents" />
          </Stepper>
        </div>

        {/* Steps */}
        {currentStep === 1 && (
          <ApplicationFormStep
            formData={formData}
            onInputChange={handleInputChange}
            onNext={handleCreateApplication}
            isValid={isStep1Valid}
          />
        )}

        {currentStep === 2 && (
          <DocumentUploadStep
            uploadedFiles={uploadedFiles as FileMap}
            onFileUpload={handleFileUpload}
            onFinish={handleFinish}
          />
        )}
      </div>
    </div>
      
      <MainFooter />
    </div>
  )
}

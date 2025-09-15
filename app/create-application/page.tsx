"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Stepper } from "@mantine/core"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowLeft } from "lucide-react"

import "@mantine/core/styles.css"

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
            Application Name
          </Label>
          <Input
            id="applicationName"
            type="text"
            placeholder="Enter application name"
            value={formData.applicationName}
            onChange={(e) => onInputChange("applicationName", e.target.value)}
            className="focus:ring-2 focus:ring-blue-500"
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
            className="focus:ring-2 focus:ring-blue-500"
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

  return (
    <Card className="max-w-2xl mx-auto shadow-md border rounded-xl">
      <CardContent className="p-8 space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold text-gray-800">
            Upload Required Documents
          </h2>
          <p className="text-gray-600">
            Please upload all 5 required borrower documents (PDF only).
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {[
            { key: "application", label: "Application Form" },
            { key: "bank", label: "Bank Statement" },
            { key: "paystub", label: "Pay Stub" },
            { key: "tax", label: "Tax Return" },
            { key: "id", label: "ID Proof" },
          ].map((doc) => (
            <div key={doc.key} className="space-y-2">
              <Label htmlFor={doc.key} className="font-medium text-gray-700">
                {doc.label}
              </Label>
              <Input
                id={doc.key}
                type="file"
                accept="application/pdf"
                onChange={(e) =>
                  handleFileChange(doc.key as keyof FileMap, e.target.files)
                }
                className="focus:ring-2 focus:ring-blue-500"
              />
              {uploadedFiles[doc.key as keyof FileMap] && (
                <p className="text-sm text-green-600 mt-1">
                  ✅ {uploadedFiles[doc.key as keyof FileMap]?.name} uploaded
                </p>
              )}
            </div>
          ))}
        </div>

        {isComplete && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
            <p className="text-green-700 font-medium">
              ✅ All required documents uploaded.
            </p>
          </div>
        )}

        <Button
          onClick={onFinish}
          disabled={!isComplete}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white font-semibold"
        >
          {isComplete ? "Upload all documents" : "Upload all documents to continue"}
        </Button>
      </CardContent>
    </Card>
  )
}

// ----------------- Main Page -----------------
export default function CreateApplication() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({ applicationName: "", loanAmount: "" })
  const [uploadedFiles, setUploadedFiles] = useState<FileMap>({
    application: null,
    bank: null,
    paystub: null,
    tax: null,
    id: null,
  })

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

  const handleFinish = () => {
    router.push("/?success=true")
  }

  const isStep1Valid =
    formData.applicationName.trim() !== "" && formData.loanAmount.trim() !== ""

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header with Back Button */}
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="sm" className="text-gray-700">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Loan Application</h1>
        </div>

        {/* Stepper */}
        <div className="bg-white shadow-sm rounded-lg p-6 border">
          <Stepper
            active={currentStep - 1}
            onStepClick={() => {}}
            className="mb-2"
            size="sm"
            allowNextStepsSelect={false}
          >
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
            uploadedFiles={uploadedFiles}
            onFileUpload={handleFileUpload}
            onFinish={handleFinish}
          />
        )}
      </div>
    </div>
  )
}

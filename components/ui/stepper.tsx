"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { CheckCircle, Clock } from "lucide-react"

interface StepperContextValue {
  currentStep: number
  totalSteps: number
  orientation: "horizontal" | "vertical"
}

const StepperContext = React.createContext<StepperContextValue | undefined>(undefined)

function useStepperContext() {
  const context = React.useContext(StepperContext)
  if (!context) {
    throw new Error("Stepper components must be used within a Stepper")
  }
  return context
}

interface StepperProps {
  currentStep: number
  children: React.ReactNode
  orientation?: "horizontal" | "vertical"
  className?: string
}

const Stepper = React.forwardRef<HTMLDivElement, StepperProps>(
  ({ currentStep, children, orientation = "horizontal", className, ...props }, ref) => {
    const totalSteps = React.Children.count(children)

    return (
      <StepperContext.Provider value={{ currentStep, totalSteps, orientation }}>
        <div
          ref={ref}
          className={cn(
            "flex",
            orientation === "horizontal" ? "items-center justify-center space-x-8" : "flex-col space-y-4",
            className,
          )}
          {...props}
        >
          {children}
        </div>
      </StepperContext.Provider>
    )
  },
)
Stepper.displayName = "Stepper"

interface StepProps {
  step: number
  title: string
  description?: string
  children?: React.ReactNode
  className?: string
}

const Step = React.forwardRef<HTMLDivElement, StepProps>(
  ({ step, title, description, children, className, ...props }, ref) => {
    const { currentStep, totalSteps, orientation } = useStepperContext()

    const isCompleted = step < currentStep
    const isCurrent = step === currentStep
    const isPending = step > currentStep

    const getStepIcon = () => {
      if (isCompleted) {
        return <CheckCircle className="w-6 h-6 text-white" />
      }
      if (isCurrent) {
        return <span className="text-white font-semibold">{step}</span>
      }
      return <span className="text-gray-400 font-semibold">{step}</span>
    }

    const getStepColor = () => {
      if (isCompleted) return "bg-green-500"
      if (isCurrent) return "bg-blue-500"
      return "bg-gray-300"
    }

    return (
      <div
        ref={ref}
        className={cn("flex items-center", orientation === "vertical" && "flex-col", className)}
        {...props}
      >
        {/* Step Circle */}
        <div className="flex flex-col items-center">
          <div className={cn("w-12 h-12 rounded-full flex items-center justify-center", getStepColor())}>
            {getStepIcon()}
          </div>
          <div className="mt-3 text-center">
            <p className="font-semibold text-gray-900">{title}</p>
            {description && <p className="text-sm text-gray-600 mt-1">{description}</p>}
            {children}
          </div>
        </div>

        {/* Connector Line */}
        {step < totalSteps && orientation === "horizontal" && (
          <div className="flex-1 h-1 bg-gray-200 mx-4 mt-[-20px]">
            <div className={cn("h-full", isCompleted ? "bg-green-500" : "bg-gray-200")} />
          </div>
        )}
      </div>
    )
  },
)
Step.displayName = "Step"

interface ApprovalStepProps {
  step: number
  title: string
  approver?: string
  date?: string
  time?: string
  isCompleted: boolean
  isCurrent: boolean
  className?: string
}

const ApprovalStep = React.forwardRef<HTMLDivElement, ApprovalStepProps>(
  ({ step, title, approver, date, time, isCompleted, isCurrent, className, ...props }, ref) => {
    const { totalSteps, orientation } = useStepperContext()

    const getStepIcon = () => {
      if (isCompleted) {
        return <CheckCircle className="w-6 h-6 text-white" />
      }
      if (isCurrent) {
        return <span className="text-white font-semibold">{step}</span>
      }
      return <span className="text-gray-400 font-semibold">{step}</span>
    }

    const getStepColor = () => {
      if (isCompleted) return "bg-green-500"
      if (isCurrent) return "bg-blue-500"
      return "bg-gray-300"
    }

    return (
      <div ref={ref} className={cn("flex items-center", className)} {...props}>
        {/* Step Circle */}
        <div className="flex flex-col items-center">
          <div className={cn("w-12 h-12 rounded-full flex items-center justify-center", getStepColor())}>
            {getStepIcon()}
          </div>
          <div className="mt-3 text-center">
            <p className="font-semibold text-gray-900">{title}</p>
            {isCompleted && approver && (
              <div className="mt-2 text-sm text-gray-600">
                <p className="flex items-center gap-1">
                  {title === "Approval Initiated" ? `Initiated by ${approver}` : `Approved by ${approver}`}
                </p>
                {date && time && (
                  <p className="flex items-center gap-1 mt-1">
                    {date} {time}
                  </p>
                )}
              </div>
            )}
            {isCurrent && !isCompleted && (
              <div className="mt-2 text-sm text-blue-600">
                <p className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  Awaiting Approval
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Connector Line */}
        {step < totalSteps && orientation === "horizontal" && (
          <div className="flex-1 h-1 bg-gray-200 mx-4 mt-[-20px]">
            <div className={cn("h-full", isCompleted ? "bg-green-500" : "bg-gray-200")} />
          </div>
        )}
      </div>
    )
  },
)
ApprovalStep.displayName = "ApprovalStep"

export { Stepper, Step, ApprovalStep }

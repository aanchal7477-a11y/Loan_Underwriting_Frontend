"use client"

import { Stepper, Step } from "@/components/ui/stepper"

interface ApplicationFormStepperProps {
  currentStep: number
  className?: string
}

export function ApplicationFormStepper({ currentStep, className }: ApplicationFormStepperProps) {
  return (
    <div className={className}>
      <Stepper currentStep={currentStep} orientation="horizontal">
        <Step step={1} title="New Application" />
        <Step step={2} title="Upload Documents" />
        <Step step={3} title="Application Status" />
      </Stepper>
    </div>
  )
}

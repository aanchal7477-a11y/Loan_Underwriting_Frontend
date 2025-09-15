"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Stepper, ApprovalStep } from "@/components/ui/stepper"

interface ApprovalStage {
  stage: string
  completed: boolean
  approver: string | null
  date: string | null
  time: string | null
}

interface ApplicationProgressTrackerProps {
  approvalStages: ApprovalStage[]
  className?: string
}

export function ApplicationProgressTracker({ approvalStages, className }: ApplicationProgressTrackerProps) {
  const currentStepIndex = approvalStages.findIndex((stage) => !stage.completed)
  const currentStep = currentStepIndex === -1 ? approvalStages.length : currentStepIndex + 1

  return (
    <Card className={className}>
      <CardContent className="p-8">
        <Stepper currentStep={currentStep} orientation="horizontal">
          {approvalStages.map((stage, index) => (
            <ApprovalStep
              key={stage.stage}
              step={index + 1}
              title={stage.stage}
              approver={stage.approver || undefined}
              date={stage.date || undefined}
              time={stage.time || undefined}
              isCompleted={stage.completed}
              isCurrent={index + 1 === currentStep}
            />
          ))}
        </Stepper>
      </CardContent>
    </Card>
  )
}

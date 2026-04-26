"use client"

import { useTransition } from "react"
import { Checkbox } from "@/components/ui/checkbox"
import { toggleReleaseStep } from "@/actions/releaseActions" 
import { toast } from "sonner" 

// The 7 Standard Launch Steps
const RELEASE_STEPS = [
  { id: 1, label: "Code Freeze & PR Merge" },
  { id: 2, label: "QA Regression Testing" },
  { id: 3, label: "Deploy to Staging Environment" },
  { id: 4, label: "Database Migrations Checked" },
  { id: 5, label: "Deploy to Production" },
  { id: 6, label: "Post-Launch Smoke Tests" },
  { id: 7, label: "Marketing / Public Announcement" },
]

export default function ReleaseChecklist({ 
  releaseId, 
  completedSteps 
}: { 
  releaseId: string
  completedSteps: number[] 
}) {
  const [isPending, startTransition] = useTransition()

  const handleToggle = (stepId: number, isChecked: boolean) => {
    // startTransition puts the server action in the background
    startTransition(async () => {
      try {
        await toggleReleaseStep(releaseId, stepId, isChecked)
        
        //  Show a quick toast notification
        if (isChecked) {
          toast.success("Step completed!")
        }
      } catch (error) {
        toast.error("Failed to update step")
      }
    })
  }

  return (
    <div className="space-y-3">
      {RELEASE_STEPS.map((step) => {
        const isCompleted = completedSteps.includes(step.id)

        return (
          <div 
            key={step.id} 
            className={`flex items-center space-x-3 p-4 border rounded-lg transition-colors ${
              isCompleted ? "bg-muted/50 border-primary/20" : "bg-card hover:bg-accent/50"
            }`}
          >
            <Checkbox
              id={`step-${step.id}`}
              checked={isCompleted}
              disabled={isPending} // Prevents spam-clicking while DB is updating
              onCheckedChange={(checked) => handleToggle(step.id, checked as boolean)}
              className="h-5 w-5"
            />
            <label
              htmlFor={`step-${step.id}`}
              className={`text-sm font-medium leading-none cursor-pointer grow ${
                isCompleted ? "text-muted-foreground line-through" : ""
              }`}
            >
              {step.label}
            </label>
          </div>
        )
      })}
    </div>
  )
}
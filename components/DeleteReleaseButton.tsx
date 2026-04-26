"use client"

import { useTransition } from "react"
import { Button } from "@/components/ui/button"
import { deleteRelease } from "@/actions/releaseActions" // Ensure path is correct!
import { toast } from "sonner"

export default function DeleteReleaseButton({ releaseId }: { releaseId: string }) {
  const [isPending, startTransition] = useTransition()

  const handleDelete = () => {
    
    const isConfirmed = window.confirm("Are you sure you want to delete this release? This cannot be undone.")
    
    if (isConfirmed) {
      startTransition(async () => {
        try {
          await deleteRelease(releaseId)
          toast.success("Release deleted permanently.")
        } catch (error) {
          if (error instanceof Error && error.message !== "NEXT_REDIRECT") {
             toast.error("Failed to delete release.")
          }
        }
      })
    }
  }

  return (
    <Button 
      variant="destructive" 
      onClick={handleDelete} 
      disabled={isPending}
    >
      {isPending ? "Deleting..." : "Delete Release"}
    </Button>
  )
}
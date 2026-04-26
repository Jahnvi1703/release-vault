"use client"

import { useState } from "react"
import { createRelease } from "@/actions/releaseActions"
import { Button } from "@/components/ui/button"
import { 
  Dialog, DialogContent, DialogHeader, 
  DialogTitle, DialogTrigger, DialogFooter 
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"

export default function CreateReleaseButton() {
  const [name, setName] = useState("")
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleCreate = async () => {
    if (!name) return toast.error("Please enter a name")
    
    setLoading(true)
    const result = await createRelease(name)
    
    if (result.success) {
      toast.success("Release created!")
      setOpen(false) // Close modal
      setName("")    // Reset input
    } else {
      toast.error("Failed to create")
    }
    setLoading(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="lg">+ New Release</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create New Release</DialogTitle>
        </DialogHeader>
        <div className="py-4">
          <Input 
            placeholder="e.g., My Best Video Ever" 
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <DialogFooter>
          <Button onClick={handleCreate} disabled={loading}>
            {loading ? "Creating..." : "Save Project"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
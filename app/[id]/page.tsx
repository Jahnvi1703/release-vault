import { getDb } from "@/lib/db"
import { notFound } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import ReleaseChecklist from "@/components/ReleaseChecklist" 
import DeleteReleaseButton from "@/components/DeleteReleaseButton"

export default async function ReleaseDetailPage({ params }: { params: Promise<{ id: string }> }) {
  // 1. Get  database connection
  const db = getDb()

  const resolvedParams=await params

  // 2. Fetch the specific release using the ID from the URL
  const release = await db.release.findUnique({
    where: { 
      id: resolvedParams.id 
    }
  })

  // 3. If someone types a fake ID in the URL, showing Next.js 404 page
  if (!release) {
    notFound()
  }

 
  const formattedDate = new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
  }).format(release.date)

  return (
    <main className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Back Button */}
      <Link href="/">
        <Button variant="outline" className="mb-4">← Back to Vault</Button>
      </Link>
   
   <DeleteReleaseButton releaseId={release.id} />

      {/* Header Card */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-3xl font-bold">{release.name}</CardTitle>
              <CardDescription className="text-lg mt-2">Target Date: {formattedDate}</CardDescription>
            </div>
            <Badge variant={release.status === "DONE" ? "default" : "secondary"} className="text-sm px-3 py-1">
              {release.status}
            </Badge>
          </div>
        </CardHeader>
        {release.additionalInfo && (
          <CardContent>
            <div className="bg-muted p-4 rounded-md text-sm">
              <span className="font-semibold">Additional Info:</span> {release.additionalInfo}
            </div>
          </CardContent>
        )}
      </Card>

      {/* The Checklist Component (Client Component) 
        We pass the ID and the array of completed steps so it knows what to render
      */}
      <div className="mt-8">
        <h2 className="text-2xl font-bold mb-4">Launch Checklist</h2>
        <ReleaseChecklist 
          releaseId={release.id} 
          completedSteps={release.completedSteps} 
        />
      </div>
    </main>
  )
}

import { getDb } from "@/lib/db" // 
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import CreateReleaseButton from "@/components/CreateReleaseButton" 

export default async function HomePage() {
console.log("THE URL IS:", process.env.DATABASE_URL ? "FOUND IT" : "STILL MISSING")
const db=getDb()

  const releases = await db.release.findMany({
    orderBy: { createdAt: 'desc' }
  })

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight">Release Vault</h1>
            <p className="text-muted-foreground">Modern checklist for high-performing creators.</p>
          </div>
          
          {/* THE CREATE BUTTON: Opens a Modal */}
          <CreateReleaseButton />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {releases.map((release) => (
            <Link key={release.id} href={`/${release.id}`}>
              <Card className="hover:ring-2 hover:ring-black transition-all cursor-pointer">
                <CardHeader>
                  <CardTitle>{release.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-between items-center">
                    <Badge variant={release.status === "DONE" ? "default" : "secondary"}>
                      {release.status}
                    </Badge>
                    <span className="text-sm font-medium">
                      {release.completedSteps.length} / 7 Tasks
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
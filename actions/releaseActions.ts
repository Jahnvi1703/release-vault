"use server"

import { getDb } from "@/lib/db" 
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"


// 1.  CREATE A RELEASE
export async function createRelease(name: string, additionalInfo?: string) {
  try {
    const db=getDb()
    const release = await db.release.create({
      data: {
        name: name,
        date: new Date(), 
        status: "PLANNED",
        additionalInfo: additionalInfo || null,
        completedSteps: [] // Starts empty!
      }
    })
    revalidatePath("/dashboard")
    return { success: true, release }
  } catch (error) {
    return { success: false, error: "Failed to create release" }
  }
}

// 2.  SAVE (The Array Toggle Logic)
export async function toggleReleaseStep(id: string, stepNumber: number, isCompleted:boolean) {
  try {
    const db=getDb()
    // A. Getting the current state using the Prisma CUID
    const release = await db.release.findUnique({ where: { id: id } })
    if (!release) throw new Error("Release not found")

      // B. The Array Logic (Add or Remove)
      let updatedSteps = [...release.completedSteps]
    if(isCompleted){
      if(!updatedSteps.includes(stepNumber)) {
        updatedSteps.push(stepNumber)
      }
    }else{
   // Uncheck it (Remove from array)
      updatedSteps = updatedSteps.filter(step => step !== stepNumber)
    }
    

    // C. The Derived Status Logic
    let newStatus: "PLANNED" | "ONGOING" | "DONE" = "ONGOING"
    if (updatedSteps.length === 0) newStatus = "PLANNED"
    if (updatedSteps.length === 7) newStatus = "DONE" 

    // D. Save to Prisma
    const updatedRelease = await db.release.update({
      where: { id: id },
      data: {
        completedSteps: updatedSteps,
        status: newStatus
      }
    })

    // E. Tell Next.js to update the specific pages we are using!
    revalidatePath("/")         // Updates the main list
    revalidatePath(`/${id}`)    // Updates the specific detail page
    
    return { success: true, release: updatedRelease }
  } catch (error) {
    return { success: false, error: "Failed to update step" }
  }
}







export async function deleteRelease(id: string) {
  const db = getDb()
  
  // 1. Delete from Prisma
  await db.release.delete({
    where: { id: id }
  })

  // 2. Clear the cache for the home page
  revalidatePath("/")

  // 3. Kick the user back to the home page
  redirect("/")
}
import { PrismaClient } from '@prisma/client'

declare global {
  var prismaCached: PrismaClient | undefined
}

export const getDb = () => {
  // 1. Check for healthy cached connection
  if (globalThis.prismaCached) return globalThis.prismaCached;


  const client = new PrismaClient()

  // 3. Cache it
  if (process.env.NODE_ENV !== 'production') {
    globalThis.prismaCached = client
  }

  return client
}
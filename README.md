# Release Vault

A full-stack Next.js application for managing software releases, tracking deployment checklists, and monitoring launch statuses. Built with React Server Components, Server Actions, Prisma, and Neon PostgreSQL.

## 🚀 Local Setup Instructions

Follow these steps to run the project locally on your machine.

### Prerequisites
- [Node.js](https://nodejs.org/) (v18.17 or higher)
- A PostgreSQL database (e.g., [Neon.tech](https://neon.tech/))

### 1. Install Dependencies
Open your terminal in the project directory and run:
```bash
npm install
2. Configure Environment Variables
Create a .env file in the root of your project and add your PostgreSQL connection string:

Code snippet
DATABASE_URL="postgresql://<user>:<password>@<host>/<database>?sslmode=require"


3. Setup Database
Generate the Prisma client and push the schema to your database:

Bash
npx prisma generate
npx prisma db push
4. Start the Development Server
Bash
npm run dev
Open http://localhost:3000 in your browser to view the application.

🗄️ Database Schema
The application uses Prisma ORM to manage the database. Below is the core schema (prisma/schema.prisma):

Code snippet
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model Release {
  id             String        @id @default(cuid())
  name           String  
  date           DateTime
  status         ReleaseStatus @default(PLANNED)
  additionalInfo String?

  // An array of numbers representing which steps (1-7) are completed
  completedSteps Int[]         @default([])

  createdAt      DateTime      @default(now())
}

enum ReleaseStatus{
  PLANNED
  ONGOING 
  DONE
}
🔌 API / Server Actions
Because this project utilizes modern Next.js 14+ App Router architecture, it relies on React Server Actions and direct Server Component fetching instead of traditional REST /api routes. These function as the internal API for the application:

Data Fetching (Server Components)
GET / (Vault): Fetches all release records ordered by creation date using db.release.findMany().

GET /[id] (Release Detail): Fetches a single release and its checklist data by ID using db.release.findUnique().

Mutations (Server Actions in actions/releaseActions.ts)
Action	Parameters	Description
createRelease		Validates user input and creates a new release. Initializes with a PLANNED status and an empty checklist.
toggleReleaseStep	
id: string
stepNumber: number
isCompleted: boolean

Adds or removes a specific launch step from the completedSteps array. Auto-derives the overall status (PLANNED, ONGOING, or DONE) based on checklist progress.
deleteRelease	id: string	Permanently deletes a release by its ID, revalidates the cache, and redirects the user back to the home dashboard.




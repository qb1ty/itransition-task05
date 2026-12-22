import { redirect } from "next/navigation"
import type { ReactNode } from "react"
import { sessionService } from "@/server/modules/auth/services/session.service"

export const dynamic = "force-dynamic"

export default async function ProtectedGroupLayout({
  children,
}: {
  children: ReactNode
}) {
  const activeUser = await sessionService.getActiveUser()

  if (!activeUser) {
    redirect("/login")
  }

  return <>{children}</>
}

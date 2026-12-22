import { redirect } from "next/navigation"
import type { ReactNode } from "react"
import { sessionService } from "@/server/modules/auth/services/session.service"

export const dynamic = "force-dynamic"

export default async function AuthGroupLayout({
  children,
}: {
  children: ReactNode
}) {
  const activeUser = await sessionService.getActiveUser()

  if (activeUser) {
    redirect("/")
  }

  return <>{children}</>
}

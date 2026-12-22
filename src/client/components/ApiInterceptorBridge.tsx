"use client"

import { useQueryClient } from "@tanstack/react-query"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { toast } from "sonner"
import { setupApiInterceptors } from "@/client/http/api.client"
import { extractErrorMessage } from "@/client/http/utils/http-error.util"
import { SESSION_ENDED_TOAST_ID } from "@/client/providers/constants/providers.constants"

export default function ApiInterceptorBridge() {
  const router = useRouter()
  const queryClient = useQueryClient()

  useEffect(() => {
    return setupApiInterceptors((error) => {
      queryClient.clear()
      toast.error(extractErrorMessage(error), { id: SESSION_ENDED_TOAST_ID })
      router.replace("/login")
      router.refresh()
    })
  }, [queryClient, router])

  return null
}

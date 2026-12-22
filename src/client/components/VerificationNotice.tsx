"use client"

import { useQueryClient } from "@tanstack/react-query"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useEffect, useRef } from "react"
import { toast } from "sonner"
import { AUTH_QUERY_KEY } from "@/client/modules/auth/constants/auth.constants"
import { USERS_QUERY_KEY } from "@/client/modules/users/constants/users.constants"
import type { VerifyEmailResult } from "@/shared/types/user.types"
import {
  VERIFICATION_NOTICES,
  VERIFIED_QUERY_PARAM,
} from "@/client/providers/constants/providers.constants"

export default function VerificationNotice() {
  const searchParams = useSearchParams()
  const pathname = usePathname()
  const router = useRouter()
  const queryClient = useQueryClient()
  const handledRef = useRef<string | null>(null)

  useEffect(() => {
    const verified = searchParams.get(VERIFIED_QUERY_PARAM)

    if (!verified || handledRef.current === verified) return

    handledRef.current = verified

    const key = (
      verified in VERIFICATION_NOTICES ? verified : "invalid"
    ) as VerifyEmailResult
    const notice = VERIFICATION_NOTICES[key]

    if (notice.type === "success") {
      toast.success(notice.message)
      void queryClient.invalidateQueries({ queryKey: AUTH_QUERY_KEY })
      void queryClient.invalidateQueries({ queryKey: USERS_QUERY_KEY })
    } else {
      toast.error(notice.message)
    }

    const nextParams = new URLSearchParams(searchParams.toString())
    nextParams.delete(VERIFIED_QUERY_PARAM)
    const queryString = nextParams.toString()

    router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
      scroll: false,
    })
  }, [searchParams, pathname, router, queryClient])

  return null
}

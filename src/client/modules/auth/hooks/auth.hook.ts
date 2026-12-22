"use client"

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { useRouter } from "next/navigation"
import { useCallback } from "react"
import { toast } from "sonner"
import { extractErrorMessage } from "@/client/http/utils/http-error.util"
import type { AuthResponse } from "@/shared/types/auth.types"
import { authApi } from "../api/auth.api"
import { AUTH_QUERY_KEY, AUTH_STALE_TIME_MS } from "../constants/auth.constants"

export function useCurrentUser() {
  return useQuery({
    queryKey: AUTH_QUERY_KEY,
    queryFn: authApi.getMe,
    staleTime: AUTH_STALE_TIME_MS,
  })
}

function useApplySession() {
  const queryClient = useQueryClient()
  const router = useRouter()

  return useCallback(
    (data: AuthResponse) => {
      queryClient.setQueryData(AUTH_QUERY_KEY, data.user)
      toast.success(data.message)
      router.replace("/")
      router.refresh()
    },
    [queryClient, router],
  )
}

export function useLogin() {
  const applySession = useApplySession()
  return useMutation({
    mutationFn: authApi.login,
    onSuccess: applySession,
  })
}

export function useRegister() {
  const applySession = useApplySession()
  return useMutation({
    mutationFn: authApi.register,
    onSuccess: applySession,
  })
}

export function useLogout() {
  const queryClient = useQueryClient()
  const router = useRouter()

  return useMutation({
    mutationFn: authApi.logout,
    onSuccess: () => {
      queryClient.clear()
      router.replace("/login")
      router.refresh()
    },
    onError: (error) => {
      toast.error(extractErrorMessage(error))
    },
  })
}

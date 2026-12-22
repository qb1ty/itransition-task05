"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"
import {
  extractErrorMessage,
  isUnauthorizedError,
} from "@/client/http/utils/http-error.util"
import type { BulkMutationOptions } from "../types/hooks.types"

export function useBulkMutation<TVariables>({
  mutationFn,
  invalidateKey,
  formatSuccess,
  onDone,
}: BulkMutationOptions<TVariables>) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn,
    onSuccess: (result) => {
      onDone()

      if (!result.selfAffected) {
        if (result.count > 0) {
          toast.success(formatSuccess(result.count))
        } else {
          toast.info("No matching users were updated")
        }
      }

      void queryClient.invalidateQueries({ queryKey: invalidateKey })
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) return
      toast.error(extractErrorMessage(error))
    },
  })
}

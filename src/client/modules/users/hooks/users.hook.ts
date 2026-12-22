"use client"

import { keepPreviousData, useQuery } from "@tanstack/react-query"
import { useBulkMutation } from "@/client/libs/hooks/mutation.hook"
import type { UsersQuery } from "@/shared/types/user.types"
import { usersApi } from "../api/users.api"
import { USERS_QUERY_KEY } from "../constants/users.constants"

export function useUsers(query: UsersQuery) {
  return useQuery({
    queryKey: [...USERS_QUERY_KEY, query],
    queryFn: () => usersApi.getUsers(query),
    placeholderData: keepPreviousData,
  })
}

export function useUserActions(onDone: () => void) {
  const block = useBulkMutation({
    mutationFn: usersApi.block,
    invalidateKey: USERS_QUERY_KEY,
    formatSuccess: (count) => `Blocked ${count} user(s)`,
    onDone,
  })

  const unblock = useBulkMutation({
    mutationFn: usersApi.unblock,
    invalidateKey: USERS_QUERY_KEY,
    formatSuccess: (count) => `Unblocked ${count} user(s)`,
    onDone,
  })

  const remove = useBulkMutation({
    mutationFn: usersApi.remove,
    invalidateKey: USERS_QUERY_KEY,
    formatSuccess: (count) => `Deleted ${count} user(s)`,
    onDone,
  })

  const removeUnverified = useBulkMutation({
    mutationFn: () => usersApi.removeUnverified(),
    invalidateKey: USERS_QUERY_KEY,
    formatSuccess: (count) => `Deleted ${count} unverified user(s)`,
    onDone,
  })

  const isBusy =
    block.isPending ||
    unblock.isPending ||
    remove.isPending ||
    removeUnverified.isPending

  return { block, unblock, remove, removeUnverified, isBusy }
}

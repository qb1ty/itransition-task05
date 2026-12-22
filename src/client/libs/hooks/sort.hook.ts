"use client"

import { useCallback, useState } from "react"
import type { SortOrder } from "@/shared/types/user.types"
import type { SortState } from "../types/hooks.types"

export function useSort<TField extends string>(
  defaultField: TField,
  defaultOrder: SortOrder = "desc",
): SortState<TField> {
  const [sortBy, setSortBy] = useState<TField>(defaultField)
  const [order, setOrder] = useState<SortOrder>(defaultOrder)

  const toggleSort = useCallback(
    (field: TField) => {
      if (sortBy === field) {
        setOrder((prev) => (prev === "asc" ? "desc" : "asc"))
        return
      }

      setSortBy(field)
      setOrder(field === defaultField ? defaultOrder : "asc")
    },
    [sortBy, defaultField, defaultOrder],
  )

  return { sortBy, order, toggleSort }
}

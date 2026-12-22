"use client"

import { useCallback, useMemo, useState } from "react"
import type {
  HeaderCheckState,
  Identifiable,
  SelectionState,
} from "../types/hooks.types"

export function useSelection<T extends Identifiable>(
  items: T[],
): SelectionState {
  const [rawSelectedIds, setRawSelectedIds] = useState<string[]>([])

  const selectedIds = useMemo(() => {
    const validIds = new Set(items.map((item) => item.id))
    return rawSelectedIds.filter((id) => validIds.has(id))
  }, [items, rawSelectedIds])

  const allSelected = items.length > 0 && selectedIds.length === items.length
  const someSelected =
    selectedIds.length > 0 && selectedIds.length < items.length

  const headerChecked: HeaderCheckState = allSelected
    ? true
    : someSelected
      ? "indeterminate"
      : false

  const toggleAll = useCallback(() => {
    setRawSelectedIds(allSelected ? [] : items.map((item) => item.id))
  }, [allSelected, items])

  const toggleOne = useCallback((id: string) => {
    setRawSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }, [])

  const clear = useCallback(() => setRawSelectedIds([]), [])

  return {
    selectedIds,
    selectedCount: selectedIds.length,
    headerChecked,
    toggleAll,
    toggleOne,
    clear,
  }
}

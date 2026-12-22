import type { QueryKey } from "@tanstack/react-query"
import type { BulkActionResult, SortOrder } from "@/shared/types/user.types"

export interface Identifiable {
  id: string
}

export type HeaderCheckState = boolean | "indeterminate"

export interface SelectionState {
  selectedIds: string[]
  selectedCount: number
  headerChecked: HeaderCheckState
  toggleAll: () => void
  toggleOne: (id: string) => void
  clear: () => void
}

export interface SortState<TField extends string> {
  sortBy: TField
  order: SortOrder
  toggleSort: (field: TField) => void
}

export interface BulkMutationOptions<TVariables> {
  mutationFn: (variables: TVariables) => Promise<BulkActionResult>
  invalidateKey: QueryKey
  formatSuccess: (count: number) => string
  onDone: () => void
}

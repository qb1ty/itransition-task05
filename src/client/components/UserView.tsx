"use client"

import { useMemo, useState } from "react"
import Header from "@/client/components/layout/Header"
import { Alert, AlertDescription } from "@/client/components/ui/alert"
import { extractErrorMessage } from "@/client/http/utils/http-error.util"
import { useDebouncedValue } from "@/client/libs/hooks/debounced.hook"
import { useSelection } from "@/client/libs/hooks/selection.hook"
import { useSort } from "@/client/libs/hooks/sort.hook"
import type { SortField } from "@/shared/types/user.types"
import {
  useUserActions,
  useUsers,
} from "@/client/modules/users/hooks/users.hook"
import UserTable from "./UserTable"
import UserToolbar from "./UserToolbar"

export default function UsersView() {
  const [filterInput, setFilterInput] = useState("")
  const debouncedFilter = useDebouncedValue(filterInput.trim())
  const sort = useSort<SortField>("lastLoginAt", "desc")

  const {
    data: users = [],
    isLoading,
    isError,
    error,
  } = useUsers({
    sortBy: sort.sortBy,
    order: sort.order,
    filter: debouncedFilter || undefined,
  })

  const selection = useSelection(users)
  const actions = useUserActions(selection.clear)

  const hasUnverified = useMemo(
    () => users.some((user) => user.status === "UNVERIFIED"),
    [users],
  )

  return (
    <div className="min-h-screen bg-muted/40 flex flex-col">
      <Header />
      <main className="max-w-6xl w-full mx-auto px-4 sm:px-6 py-6">
        {isError && (
          <Alert variant="destructive" className="mb-4">
            <AlertDescription>{extractErrorMessage(error)}</AlertDescription>
          </Alert>
        )}

        <div className="bg-card border rounded-lg overflow-hidden">
          <UserToolbar
            selectedCount={selection.selectedCount}
            hasUnverified={hasUnverified}
            isBusy={actions.isBusy}
            filter={filterInput}
            onFilterChange={setFilterInput}
            onBlock={() => actions.block.mutate(selection.selectedIds)}
            onUnblock={() => actions.unblock.mutate(selection.selectedIds)}
            onDelete={() => actions.remove.mutate(selection.selectedIds)}
            onDeleteUnverified={() => actions.removeUnverified.mutate()}
          />
          <UserTable
            users={users}
            selectedIds={selection.selectedIds}
            headerChecked={selection.headerChecked}
            isLoading={isLoading}
            sortBy={sort.sortBy}
            order={sort.order}
            onToggleSort={sort.toggleSort}
            onToggleSelectAll={selection.toggleAll}
            onToggleSelectOne={selection.toggleOne}
          />
        </div>
      </main>
    </div>
  )
}

"use client"

import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react"
import { Checkbox } from "@/client/components/ui/checkbox"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/client/components/ui/table"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/client/components/ui/tooltip"
import {
  formatExactTimestamp,
  formatRelativeTime,
} from "@/client/libs/utils/date.utils"
import {
  USER_STATUS_LABEL,
  USER_TABLE_COLUMNS,
} from "@/client/modules/users/constants/users.constants"
import { SortField, SortOrder, UserDto } from "@/shared/types/user.types"
import { HeaderCheckState } from "../libs/types/hooks.types"

interface IUserTable {
  users: UserDto[]
  selectedIds: string[]
  headerChecked: HeaderCheckState
  isLoading: boolean
  sortBy: SortField
  order: SortOrder
  onToggleSort: (field: SortField) => void
  onToggleSelectAll: () => void
  onToggleSelectOne: (id: string) => void
}

export default function UserTable({
  users,
  selectedIds,
  headerChecked,
  isLoading,
  sortBy,
  order,
  onToggleSort,
  onToggleSelectAll,
  onToggleSelectOne,
}: IUserTable) {
  return (
    <Table>
      <TableHeader className="bg-muted/40">
        <TableRow>
          <TableHead className="w-11 px-4 text-center">
            <Checkbox
              checked={headerChecked}
              disabled={users.length === 0 || isLoading}
              onCheckedChange={() => onToggleSelectAll()}
              aria-label="Select or deselect all users"
            />
          </TableHead>
          {USER_TABLE_COLUMNS.map(({ field, label }) => {
            const isActive = sortBy === field
            return (
              <TableHead
                key={field}
                onClick={() => onToggleSort(field)}
                className="cursor-pointer select-none hover:bg-muted/80"
              >
                <span className="inline-flex items-center gap-1">
                  {label}
                  {!isActive ? (
                    <ArrowUpDown className="size-3.5 text-muted-foreground" />
                  ) : order === "asc" ? (
                    <ArrowUp className="size-3.5" />
                  ) : (
                    <ArrowDown className="size-3.5" />
                  )}
                </span>
              </TableHead>
            )
          })}
        </TableRow>
      </TableHeader>

      <TableBody>
        {isLoading ? (
          <TableRow>
            <TableCell
              colSpan={5}
              className="py-10 text-center text-muted-foreground"
            >
              Loading users...
            </TableCell>
          </TableRow>
        ) : users.length === 0 ? (
          <TableRow>
            <TableCell
              colSpan={5}
              className="py-10 text-center text-muted-foreground"
            >
              No users found
            </TableCell>
          </TableRow>
        ) : (
          users.map((user) => {
            const isSelected = selectedIds.includes(user.id)
            const isBlocked = user.status === "BLOCKED"

            return (
              <TableRow
                key={user.id}
                data-state={isSelected ? "selected" : undefined}
              >
                <TableCell className="w-11 px-4 text-center">
                  <Checkbox
                    checked={isSelected}
                    onCheckedChange={() => onToggleSelectOne(user.id)}
                    aria-label={`Select ${user.email}`}
                  />
                </TableCell>

                <TableCell
                  className={
                    isBlocked
                      ? "text-muted-foreground line-through whitespace-nowrap"
                      : "font-medium whitespace-nowrap"
                  }
                >
                  {user.name}
                </TableCell>

                <TableCell
                  className={
                    isBlocked
                      ? "text-muted-foreground whitespace-nowrap"
                      : "whitespace-nowrap"
                  }
                >
                  {user.email}
                </TableCell>

                <TableCell
                  className={
                    isBlocked
                      ? "text-muted-foreground whitespace-nowrap"
                      : "whitespace-nowrap"
                  }
                >
                  {USER_STATUS_LABEL[user.status]}
                </TableCell>

                <TableCell
                  className={`tabular-nums whitespace-nowrap ${
                    isBlocked ? "text-muted-foreground" : ""
                  }`}
                >
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <span className="cursor-default">
                        {formatRelativeTime(user.lastLoginAt)}
                      </span>
                    </TooltipTrigger>
                    <TooltipContent>
                      {formatExactTimestamp(user.lastLoginAt)}
                    </TooltipContent>
                  </Tooltip>
                </TableCell>
              </TableRow>
            )
          })
        )}
      </TableBody>
    </Table>
  )
}

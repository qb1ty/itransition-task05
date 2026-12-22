import type { SortField, UserStatus } from "@/shared/types/user.types"

export const USERS_QUERY_KEY = ["users"] as const

export const USER_STATUS_LABEL: Record<UserStatus, string> = {
  ACTIVE: "Active",
  UNVERIFIED: "Unverified",
  BLOCKED: "Blocked",
}

export const USER_TABLE_COLUMNS: readonly {
  field: SortField
  label: string
}[] = [
  { field: "name", label: "Name" },
  { field: "email", label: "Email" },
  { field: "status", label: "Status" },
  { field: "lastLoginAt", label: "Last seen" },
]

export const TOOLBAR_ACTION_CLASSES = {
  primary:
    "border-blue-600/40 text-blue-600 hover:bg-blue-50 hover:text-blue-700",
  danger:
    "border-destructive/40 text-destructive hover:bg-destructive/10 hover:text-destructive",
} as const

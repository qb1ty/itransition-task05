import type {
  SORT_FIELDS,
  SORT_ORDERS,
  USER_STATUSES,
} from "@/shared/constants/user.constants"

export type UserStatus = (typeof USER_STATUSES)[number]
export type SortField = (typeof SORT_FIELDS)[number]
export type SortOrder = (typeof SORT_ORDERS)[number]

export interface UserEntity<TDate = string> {
  id: string
  name: string
  email: string
  status: UserStatus
  lastLoginAt: TDate
  createdAt: TDate
}

export type PublicUser = UserEntity<Date>
export type UserDto = UserEntity<string>

export interface UserWithCredentials extends PublicUser {
  passwordHash: string
}

export interface CreateUserInput {
  name: string
  email: string
  passwordHash: string
  verificationToken: string
}

export type VerifyEmailResult = "success" | "blocked" | "invalid"

export interface BulkActionResult {
  count: number
  selfAffected: boolean
}

export interface UsersQuery {
  sortBy: SortField
  order: SortOrder
  filter?: string
}

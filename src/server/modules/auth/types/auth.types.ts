import type { UnauthorizedError } from "@/server/http/http.errors"
import type { PublicUser } from "@/shared/types/user.types"

export interface AuthServiceResult {
  user: PublicUser
  token: string
  message: string
}

export interface RegisterServiceResult extends AuthServiceResult {
  verificationToken: string
}

export interface SessionPayload {
  sub: string
  email: string
}

export type SessionResolution =
  { user: PublicUser; error: null } | { user: null; error: UnauthorizedError }

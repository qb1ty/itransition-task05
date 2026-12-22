import type { VerifyEmailResult } from "@/shared/types/user.types"

export const TOOLTIP_DELAY_MS = 150

export const SESSION_ENDED_TOAST_ID = "session-ended"

export const VERIFIED_QUERY_PARAM = "verified"

export const VERIFICATION_NOTICES: Record<
  VerifyEmailResult,
  { type: "success" | "error"; message: string }
> = {
  success: {
    type: "success",
    message: "Email confirmed. Your account is now active.",
  },
  blocked: {
    type: "error",
    message: "Your account is blocked and remains blocked.",
  },
  invalid: {
    type: "error",
    message: "Verification link is invalid or already used.",
  },
}

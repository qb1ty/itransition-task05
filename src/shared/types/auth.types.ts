import type { z } from "zod"
import type { loginSchema, registerSchema } from "@/shared/schemas/auth.schema"
import type { UserDto } from "./user.types"

export type LoginInput = z.infer<typeof loginSchema>
export type RegisterInput = z.infer<typeof registerSchema>

export interface AuthResponse {
  user: UserDto
  message: string
}

export interface MessageResponse {
  message: string
}

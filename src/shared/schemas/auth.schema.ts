import { z } from "zod"
import {
  emailSchema,
  nameSchema,
  nonEmptyPasswordSchema,
} from "./primitives.schema"

export const loginSchema = z.object({
  email: emailSchema,
  password: nonEmptyPasswordSchema,
})

export const registerSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  password: nonEmptyPasswordSchema,
})

export const verifyQuerySchema = z.object({
  token: z.string().optional(),
})

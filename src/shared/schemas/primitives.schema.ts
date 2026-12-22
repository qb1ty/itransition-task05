import { z } from "zod"

export const nameSchema = z
  .string()
  .trim()
  .min(1, "Name is required")
  .max(100, "Name must be 100 characters or fewer")

export const emailSchema = z
  .string()
  .trim()
  .email("Enter a valid email address")
  .transform((value) => value.toLowerCase())

export const nonEmptyPasswordSchema = z.string().min(1, "Password is required")

export const uuidArraySchema = z
  .array(z.string().uuid("Invalid user ID"))
  .min(1, "Select at least one user")

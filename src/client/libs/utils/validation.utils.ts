import type { z } from "zod"
import type { ValidationResult } from "../types/validation.types"

export function validateWithSchema<TSchema extends z.ZodType>(
  schema: TSchema,
  input: unknown,
): ValidationResult<z.infer<TSchema>> {
  const parsed = schema.safeParse(input)
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Check form fields",
    }
  }
  return { success: true, data: parsed.data }
}

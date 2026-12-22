import { z } from "zod"
import { SORT_FIELDS, SORT_ORDERS } from "@/shared/constants/user.constants"
import { uuidArraySchema } from "./primitives.schema"

export const bulkIdsSchema = z.object({
  ids: uuidArraySchema,
})

export const usersQuerySchema = z.object({
  sortBy: z.enum(SORT_FIELDS).default("lastLoginAt"),
  order: z.enum(SORT_ORDERS).default("desc"),
  filter: z
    .string()
    .trim()
    .optional()
    .transform((value) => (value ? value : undefined)),
})

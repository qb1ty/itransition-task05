import "server-only"
import type { Prisma } from "@orm/generated/client"

export const PUBLIC_USER_SELECT = {
  id: true,
  name: true,
  email: true,
  status: true,
  lastLoginAt: true,
  createdAt: true,
} as const satisfies Prisma.UserSelect

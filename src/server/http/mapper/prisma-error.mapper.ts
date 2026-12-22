import "server-only"
import { Prisma } from "@orm/generated/client"
import { PRISMA_ERROR_CODE } from "../http.constants"
import { AppError, ConflictError, NotFoundError } from "../http.errors"

export function mapPrismaError(error: unknown): AppError | null {
  if (!(error instanceof Prisma.PrismaClientKnownRequestError)) {
    return null
  }

  if (error.code === PRISMA_ERROR_CODE.UNIQUE_VIOLATION) {
    return new ConflictError("User with this email already exists")
  }

  if (error.code === PRISMA_ERROR_CODE.RECORD_NOT_FOUND) {
    return new NotFoundError("Record not found")
  }

  return null
}

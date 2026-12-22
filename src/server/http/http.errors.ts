import "server-only"
import { HTTP_STATUS } from "./http.constants"

export class AppError extends Error {
  public readonly statusCode: number

  public constructor(message: string, statusCode: number) {
    super(message)
    this.name = new.target.name
    this.statusCode = statusCode
  }
}

export class BadRequestError extends AppError {
  public constructor(message = "Bad request") {
    super(message, HTTP_STATUS.BAD_REQUEST)
  }
}

export class UnauthorizedError extends AppError {
  public constructor(message = "Authentication required") {
    super(message, HTTP_STATUS.UNAUTHORIZED)
  }
}

export class ForbiddenError extends AppError {
  public constructor(message = "Access denied") {
    super(message, HTTP_STATUS.FORBIDDEN)
  }
}

export class NotFoundError extends AppError {
  public constructor(message = "Resource not found") {
    super(message, HTTP_STATUS.NOT_FOUND)
  }
}

export class ConflictError extends AppError {
  public constructor(message = "Resource already exists") {
    super(message, HTTP_STATUS.CONFLICT)
  }
}

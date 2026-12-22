import axios from "axios"
import {
  CLIENT_HTTP_STATUS,
  DEFAULT_ERROR_MESSAGE,
} from "../constants/http-error.constants"

export function isUnauthorizedError(error: unknown): boolean {
  return (
    axios.isAxiosError(error) &&
    error.response?.status === CLIENT_HTTP_STATUS.UNAUTHORIZED
  )
}

export function isClientError(error: unknown): boolean {
  if (!axios.isAxiosError(error)) {
    return false
  }

  const status = error.response?.status

  return Boolean(
    status &&
    status >= CLIENT_HTTP_STATUS.BAD_REQUEST &&
    status < CLIENT_HTTP_STATUS.SERVER_ERROR,
  )
}

export function extractErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as { message?: string } | undefined

    if (typeof data?.message === "string" && data.message.trim()) {
      return data.message
    }

    if (error.message) {
      return error.message
    }
  }

  return DEFAULT_ERROR_MESSAGE
}

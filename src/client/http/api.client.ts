import axios from "axios"
import { API_BASE_URL } from "./constants/api.constants"
import type { UnauthorizedHandler } from "./types/api.types"
import { isUnauthorizedError } from "./utils/http-error.util"

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
  withCredentials: true,
})

export function setupApiInterceptors(
  onUnauthorized: UnauthorizedHandler,
): () => void {
  const id = apiClient.interceptors.response.use(
    (response) => response,
    (error: unknown) => {
      const skip =
        axios.isAxiosError(error) &&
        Boolean(error.config?.skipUnauthorizedRedirect)

      if (isUnauthorizedError(error) && !skip) {
        onUnauthorized(error)
      }

      return Promise.reject(error)
    },
  )

  return () => {
    apiClient.interceptors.response.eject(id)
  }
}

import "axios"

declare module "axios" {
  interface AxiosRequestConfig {
    skipUnauthorizedRedirect?: boolean
  }
}

export type UnauthorizedHandler = (error: unknown) => void

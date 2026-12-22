export const API_BASE_URL = "/api"

export const API_ROUTES = {
  AUTH_LOGIN: "/auth/login",
  AUTH_REGISTER: "/auth/register",
  AUTH_LOGOUT: "/auth/logout",
  AUTH_ME: "/auth/me",
  USERS: "/users",
  USERS_BLOCK: "/users/block",
  USERS_UNBLOCK: "/users/unblock",
  USERS_UNVERIFIED: "/users/unverified",
} as const

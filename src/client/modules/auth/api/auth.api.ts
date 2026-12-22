import { apiClient } from "@/client/http/api.client"
import { API_ROUTES } from "@/client/http/constants/api.constants"
import type {
  AuthResponse,
  LoginInput,
  MessageResponse,
  RegisterInput,
} from "@/shared/types/auth.types"
import type { UserDto } from "@/shared/types/user.types"

export const authApi = {
  async login(payload: LoginInput): Promise<AuthResponse> {
    const { data } = await apiClient.post<AuthResponse>(
      API_ROUTES.AUTH_LOGIN,
      payload,
      { skipUnauthorizedRedirect: true },
    )

    return data
  },

  async register(payload: RegisterInput): Promise<AuthResponse> {
    const { data } = await apiClient.post<AuthResponse>(
      API_ROUTES.AUTH_REGISTER,
      payload,
      { skipUnauthorizedRedirect: true },
    )

    return data
  },

  async logout(): Promise<MessageResponse> {
    const { data } = await apiClient.post<MessageResponse>(
      API_ROUTES.AUTH_LOGOUT,
      undefined,
      { skipUnauthorizedRedirect: true },
    )

    return data
  },

  async getMe(): Promise<UserDto> {
    const { data } = await apiClient.get<UserDto>(API_ROUTES.AUTH_ME)
    return data
  },
}

import { apiClient } from "@/client/http/api.client"
import { API_ROUTES } from "@/client/http/constants/api.constants"
import type {
  BulkActionResult,
  UserDto,
  UsersQuery,
} from "@/shared/types/user.types"

export const usersApi = {
  async getUsers(params: UsersQuery): Promise<UserDto[]> {
    const { data } = await apiClient.get<UserDto[]>(API_ROUTES.USERS, {
      params,
    })

    return data
  },

  async block(ids: string[]): Promise<BulkActionResult> {
    const { data } = await apiClient.patch<BulkActionResult>(
      API_ROUTES.USERS_BLOCK,
      { ids },
    )

    return data
  },

  async unblock(ids: string[]): Promise<BulkActionResult> {
    const { data } = await apiClient.patch<BulkActionResult>(
      API_ROUTES.USERS_UNBLOCK,
      { ids },
    )

    return data
  },

  async remove(ids: string[]): Promise<BulkActionResult> {
    const { data } = await apiClient.delete<BulkActionResult>(
      API_ROUTES.USERS,
      { data: { ids } },
    )

    return data
  },

  async removeUnverified(): Promise<BulkActionResult> {
    const { data } = await apiClient.delete<BulkActionResult>(
      API_ROUTES.USERS_UNVERIFIED,
    )

    return data
  },
}

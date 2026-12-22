import { createApiHandler } from "@/server/http/route/route-handler"
import { usersService } from "@/server/modules/users/users.service"

export const DELETE = createApiHandler({
  handler: ({ user }) => usersService.deleteUnverified(user),
})

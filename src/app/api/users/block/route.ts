import { createApiHandler } from "@/server/http/route/route-handler"
import { usersService } from "@/server/modules/users/users.service"
import { bulkIdsSchema } from "@/shared/schemas/users.schema"

export const PATCH = createApiHandler({
  bodySchema: bulkIdsSchema,
  handler: ({ body, user }) => usersService.blockUsers(body.ids, user),
})

import { createApiHandler } from "@/server/http/route/route-handler"
import { usersService } from "@/server/modules/users/users.service"
import { bulkIdsSchema, usersQuerySchema } from "@/shared/schemas/users.schema"

export const GET = createApiHandler({
  querySchema: usersQuerySchema,
  handler: ({ query }) => usersService.findAll(query),
})

export const DELETE = createApiHandler({
  bodySchema: bulkIdsSchema,
  handler: ({ body, user }) => usersService.deleteUsers(body.ids, user),
})

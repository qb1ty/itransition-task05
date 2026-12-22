import { createApiHandler } from "@/server/http/route/route-handler"

export const GET = createApiHandler({
  handler: ({ user }) => user,
})

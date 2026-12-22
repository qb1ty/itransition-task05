import { NextResponse } from "next/server"
import { sessionService } from "@/server/modules/auth/services/session.service"
import { getRequestOrigin } from "@/server/http/utils/request-origin.util"
import { createApiHandler } from "@/server/http/route/route-handler"
import { authService } from "@/server/modules/auth/auth.service"
import { verifyQuerySchema } from "@/shared/schemas/auth.schema"

export const GET = createApiHandler({
  auth: "none",
  querySchema: verifyQuerySchema,
  handler: async ({ req, query }) => {
    const result = await authService.verifyEmail(query.token)
    const activeUser = await sessionService.getActiveUser()
    const targetPath = activeUser ? "/" : "/login"
    const origin = getRequestOrigin(req)

    return NextResponse.redirect(
      new URL(`${targetPath}?verified=${result}`, origin),
    )
  },
})

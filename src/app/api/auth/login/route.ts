import { cookieService } from "@/server/modules/auth/services/cookie.service"
import { createApiHandler } from "@/server/http/route/route-handler"
import { authService } from "@/server/modules/auth/auth.service"
import { loginSchema } from "@/shared/schemas/auth.schema"

export const POST = createApiHandler({
  auth: "none",
  bodySchema: loginSchema,
  handler: async ({ body }) => {
    const { user, token, message } = await authService.login(body)
    await cookieService.set(token)
    return { user, message }
  },
})

import { cookieService } from "@/server/modules/auth/services/cookie.service"
import { createApiHandler } from "@/server/http/route/route-handler"

export const POST = createApiHandler({
  auth: "none",
  handler: async () => {
    await cookieService.clear()
    return { message: "Signed out" }
  },
})

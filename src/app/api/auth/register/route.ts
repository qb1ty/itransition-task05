import { after } from "next/server"
import { cookieService } from "@/server/modules/auth/services/cookie.service"
import { HTTP_STATUS } from "@/server/http/http.constants"
import { getRequestOrigin } from "@/server/http/utils/request-origin.util"
import { createApiHandler } from "@/server/http/route/route-handler"
import { mailService } from "@/server/modules/mail/mail.service"
import { authService } from "@/server/modules/auth/auth.service"
import { registerSchema } from "@/shared/schemas/auth.schema"

export const POST = createApiHandler({
  auth: "none",
  bodySchema: registerSchema,
  status: HTTP_STATUS.CREATED,
  handler: async ({ req, body }) => {
    const { user, token, verificationToken, message } =
      await authService.register(body)

    await cookieService.set(token)

    const origin = getRequestOrigin(req)
    const verifyUrl = `${origin}/api/auth/verify?token=${encodeURIComponent(verificationToken)}`

    after(async () => {
      await mailService.sendVerification(user.email, verifyUrl)
    })

    return { user, message }
  },
})

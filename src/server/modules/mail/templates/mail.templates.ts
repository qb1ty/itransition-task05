import "server-only"
import type { EmailTemplate } from "../types/mail.types"

export function buildVerificationEmail(verifyUrl: string): EmailTemplate {
  return {
    subject: "Confirm your email address",
    html: `
      <div style="font-family: Arial, sans-serif; color: #18181b; line-height: 1.5;">
        <h2 style="margin: 0 0 12px;">Confirm your email</h2>
        <p style="margin: 0 0 12px;">Click the link below to verify your account:</p>
        <p style="margin: 0 0 16px;"><a href="${verifyUrl}">${verifyUrl}</a></p>
        <p style="margin: 0; color: #71717a; font-size: 13px;">
          If you did not create an account, you can ignore this email.
        </p>
      </div>
    `,
  }
}

import "server-only"
import { Resend } from "resend"
import { DEFAULT_MAIL_FROM } from "./constants/main.constants"
import { buildVerificationEmail } from "./templates/mail.templates"
import type { SendEmailOptions } from "./types/mail.types"

export class MailService {
  public async send(options: SendEmailOptions): Promise<void> {
    const client = this.createClient()
    const from = process.env.MAIL_FROM?.trim() || DEFAULT_MAIL_FROM

    if (!client) {
      console.warn(
        `[mail] RESEND_API_KEY not set. Email to ${options.to} (${options.subject}):\n${options.html}`,
      )

      return
    }

    try {
      const { error } = await client.emails.send({
        from,
        to: options.to,
        subject: options.subject,
        html: options.html,
      })

      if (error) {
        console.error(
          `[mail] Failed to send email to ${options.to}:`,
          error.message,
        )
      }
    } catch (error) {
      console.error(
        `[mail] Unexpected error sending email to ${options.to}:`,
        error,
      )
    }
  }

  public sendVerification(to: string, verifyUrl: string): Promise<void> {
    const template = buildVerificationEmail(verifyUrl)
    return this.send({ to, ...template })
  }

  private createClient(): Resend | null {
    const apiKey = process.env.RESEND_API_KEY?.trim()
    return apiKey ? new Resend(apiKey) : null
  }
}

export const mailService = new MailService()

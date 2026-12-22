import "server-only"
import nodemailer, { type Transporter } from "nodemailer"
import {
  DEFAULT_SMTP_HOST,
  DEFAULT_SMTP_PORT,
  SMTP_SECURE_PORT,
} from "./constants/mail.constants"
import { buildVerificationEmail } from "./templates/mail.templates"
import type { SendEmailOptions, SmtpConfig } from "./types/mail.types"

export class MailService {
  public async send(options: SendEmailOptions): Promise<void> {
    const config = this.resolveConfig()

    if (!config) {
      console.warn(
        `[mail] SMTP credentials not set. Email to ${options.to} (${options.subject}):\n${options.html}`,
      )
      return
    }

    const transporter = this.createTransporter(config)

    try {
      await transporter.sendMail({
        from: config.from,
        to: options.to,
        subject: options.subject,
        html: options.html,
      })
    } catch (error) {
      console.error(`[mail] Failed to send email to ${options.to}:`, error)
    }
  }

  public sendVerification(to: string, verifyUrl: string): Promise<void> {
    const template = buildVerificationEmail(verifyUrl)
    return this.send({ to, ...template })
  }

  private resolveConfig(): SmtpConfig | null {
    const user = process.env.SMTP_USER?.trim()
    const pass = process.env.SMTP_PASS?.trim()

    if (!user || !pass) {
      return null
    }

    const parsedPort = Number(process.env.SMTP_PORT)
    const port =
      Number.isFinite(parsedPort) && parsedPort > 0
        ? parsedPort
        : DEFAULT_SMTP_PORT

    return {
      host: process.env.SMTP_HOST?.trim() || DEFAULT_SMTP_HOST,
      port,
      secure: port === SMTP_SECURE_PORT,
      user,
      pass,
      from:
        process.env.MAIL_FROM?.trim() ||
        `Арсен Сапарбек itransition task 5 <${user}>`,
    }
  }

  private createTransporter(config: SmtpConfig): Transporter {
    return nodemailer.createTransport({
      host: config.host,
      port: config.port,
      secure: config.secure,
      auth: {
        user: config.user,
        pass: config.pass,
      },
    })
  }
}

export const mailService = new MailService()

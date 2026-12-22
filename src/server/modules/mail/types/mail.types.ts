export interface EmailTemplate {
  subject: string
  html: string
}

export interface SendEmailOptions extends EmailTemplate {
  to: string
}

export interface SmtpConfig {
  host: string
  port: number
  secure: boolean
  user: string
  pass: string
  from: string
}

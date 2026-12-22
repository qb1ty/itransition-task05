export interface EmailTemplate {
  subject: string
  html: string
}

export interface SendEmailOptions extends EmailTemplate {
  to: string
}

"use-client"

import type { Metadata } from "next"
import { Geist } from "next/font/google"
import type { ReactNode } from "react"
import AppProviders from "@/client/components/AppProviders"
import "./globals.css"

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
})

export const metadata: Metadata = {
  title: "User Management",
  description: "Minimal workspace for account administration",
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={geist.variable}>
      <body className="font-sans antialiased">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  )
}

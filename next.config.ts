import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  serverExternalPackages: ["bcrypt", "pg", "nodemailer"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
}

export default nextConfig

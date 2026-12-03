import type { Metadata } from "next"
import { Inter } from "next/font/google"

import "./globals.css"

// Figma typography/family/primary; tokens.css maps it to --font-inter.
const inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-inter" })

export const metadata: Metadata = {
  title: {
    default: "Publishing School",
    template: "%s · Publishing School",
  },
  description: "Szkoła grafiki komputerowej w Krakowie: kursy roczne i krótkie, online i stacjonarnie.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pl" className={`${inter.variable} antialiased`}>
      <body>{children}</body>
    </html>
  )
}

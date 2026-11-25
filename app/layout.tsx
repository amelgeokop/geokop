import type React from "react"
import type { Metadata, Viewport } from "next"
import ClientLayout from "./client-layout"

import "./globals.css"

export const metadata: Metadata = {
  title: {
    default: "Geo-Kop | Mašinski iskopi i zemljani radovi Bihać",
    template: "%s | Geo-Kop Bihać",
  },
  description:
    "Geo-Kop iz Bihaća: iskopi mini bagerom, iskop temelja, kanali za vodu, struju, optiku i gas, ravnanje terena, drenaža, popločavanje betonskim kockama i uređenje dvorišta. Tel: 060 32 36 364.",
  keywords: [
    "Geo-Kop",
    "iskopi Bihać",
    "mini bager Bihać",
    "zemljani radovi",
    "iskop temelja",
    "kanali za vodu",
    "popločavanje",
    "behaton",
    "uređenje dvorišta",
    "Unsko-sanski kanton",
  ],
  generator: "v0.app",
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f59e0b" },
    { media: "(prefers-color-scheme: dark)", color: "#111827" },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <ClientLayout>{children}</ClientLayout>
}

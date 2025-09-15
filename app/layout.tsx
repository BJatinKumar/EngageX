import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
// SessionProvider moved to client wrapper
import { AIChatWidget } from "@/components/ui/ai-chat"

import SessionProviderWrapper from "@/components/session-provider-wrapper"
import "./globals.css"

export const metadata: Metadata = {
  title: "EngageX - AI-Powered Event Collaboration Platform",
  description:
    "Transform your events with AI-powered matching, immersive experiences, and data-driven insights. Join thousands of innovators building the future together.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`dark ${GeistSans.variable} ${GeistMono.variable}`}>
      <head>
        <style>{`
html {
  font-family: var(--font-sans);
}
        `}</style>
      </head>
      <body className="bg-slate-950 text-white min-h-screen font-sans">
        <SessionProviderWrapper>
          <Suspense fallback={<div>Loading...</div>}>
            {children}
            <Suspense fallback={null}>
              <AIChatWidget />
            </Suspense>
          </Suspense>
        </SessionProviderWrapper>
        <Analytics />
      </body>
    </html>
  )
}

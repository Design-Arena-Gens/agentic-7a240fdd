import type { Metadata } from 'next'
import './globals.css'
import { Bungee } from 'next/font/google'

const bungee = Bungee({ weight: '400', subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'LandZone Logo',
  description: 'Modern LandZone Minecraft Server Logo',
  icons: {
    icon: '/favicon.svg'
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hu">
      <body className={`${bungee.className} antialiased`}>{children}</body>
    </html>
  )
}

import { Header } from '@/components/Header'
import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import './globals.css'

export const metadata: Metadata = {
  title: 'Livro Saas',
  description: 'Livro Saas',
  icons: {
    icon: '/favicon.svg',
  },
}

const geist = Geist({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-geist',
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en'>
      <body style={{ margin: 0, padding: 0 }} className={geist.className}>
        <Header />
        {children}
      </body>
    </html>
  )
}

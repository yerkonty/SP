import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Providers } from '@/components/providers'
import './globals.css'

const inter = Inter({ subsets: ['latin', 'cyrillic'] })

export const metadata: Metadata = {
  title: 'Smart School Meal — Оплата школьного питания',
  description: 'Система безналичной оплаты школьного питания в Узбекистане. Контролируйте расходы ребёнка, пополняйте баланс онлайн.',
  keywords: ['школьное питание', 'оплата школьного', 'Uzbekistan', 'Payme', 'Click'],
  authors: [{ name: 'Smart School Meal' }],
  openGraph: {
    title: 'Smart School Meal',
    description: 'Оплата школьного питания стала проще',
    locale: 'uz_UZ',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="uz">
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}

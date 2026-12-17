import type { Metadata } from 'next'
import { Manrope } from 'next/font/google'
import './globals.css'

const manrope = Manrope({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-manrope',
})

export const metadata: Metadata = {
  title: 'Мебель и кухни на заказ — собственное производство | МебельПро',
  description:
    'Мебель и кухни на заказ для всех комнат дома и офиса. Бесплатный замер, 3D-проект, срок от 14 дней. Гарантия 5 лет. Рассрочка 0%.',
  keywords: 'мебель на заказ, кухни на заказ, шкафы-купе, мебель для дома',
  openGraph: {
    title: 'Мебель и кухни на заказ | МебельПро',
    description: 'Бесплатный замер и 3D-проект. Срок от 14 дней. Гарантия 5 лет.',
    type: 'website',
    locale: 'ru_RU',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <body className={`${manrope.variable} font-sans antialiased`}>{children}</body>
    </html>
  )
}
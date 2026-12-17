import type { Metadata } from 'next'
import { Manrope } from 'next/font/google'
import './globals.css'

const manrope = Manrope({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-manrope',
})

export const metadata: Metadata = {
  title: 'АРТ-КЛЕНТИ — мебель и кухни на заказ в Альметьевске',
  description:
    'Мебель и кухни на заказ в Альметьевске. Бесплатный замер, 3D-проект, срок от 14 дней. Гарантия 5 лет. Рассрочка 0%.',
  keywords:
    'мебель на заказ Альметьевск, кухни на заказ Альметьевск, шкафы-купе Альметьевск, мебель для дома',
  openGraph: {
    title: 'АРТ-КЛЕНТИ — мебель и кухни на заказ',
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
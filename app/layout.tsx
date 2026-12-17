import type { Metadata } from 'next'
import { Manrope } from 'next/font/google'
import { YandexMetricaProvider, standardYMInitParameters } from '@artginzburg/next-ym'
import './globals.css'

const manrope = Manrope({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-manrope',
})

export const metadata: Metadata = {
  title: 'Мебель на заказ в Альметьевске — кухни, шкафы, офисная мебель | АРТ-КЛЕНТИ',
  description:
    'Мебель на заказ в Альметьевске и юго-востоке Татарстана: кухни, шкафы-купе, спальни, офисная мебель. Бесплатный замер, 3D-проект, срок от 14 дней, гарантия 5 лет.',
  keywords:
    'мебель на заказ Альметьевск, кухни на заказ Альметьевск, шкафы-купе Альметьевск, офисная мебель Альметьевск, мебель Лениногорск, мебель Бугульма',
  openGraph: {
    title: 'Мебель на заказ в Альметьевске | АРТ-КЛЕНТИ',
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
      <body className={`${manrope.variable} font-sans antialiased`}>
        <YandexMetricaProvider
          initParameters={{
            ...standardYMInitParameters,
            clickmap: true,
            trackLinks: true,
            accurateTrackBounce: true,
            webvisor: true,
          }}
          id={115165787}
        >
          {children}
        </YandexMetricaProvider>
      </body>
    </html>
  )
}
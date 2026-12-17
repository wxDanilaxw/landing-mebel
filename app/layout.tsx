import type { Metadata } from 'next'
import { Manrope } from 'next/font/google'
import Script from 'next/script'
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
        {children}
        <Script id="yandex-metrica" strategy="afterInteractive">
          {`
            (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
            m[i].l=1*new Date();
            for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
            k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
            (window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");
            ym(115165787, "init", {
              clickmap: true,
              trackLinks: true,
              accurateTrackBounce: true,
              webvisor: true
            });
          `}
        </Script>
        <noscript>
          <div>
            <img
              src="https://mc.yandex.ru/watch/115165787"
              style={{ position: 'absolute', left: '-9999px' }}
              alt=""
            />
          </div>
        </noscript>
      </body>
    </html>
  )
}
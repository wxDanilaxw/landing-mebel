'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    q: 'Какие сроки изготовления мебели?',
    a: 'Стандартный срок — от 14 дней. Точный срок зависит от сложности проекта и материалов и прописывается в договоре.',
  },
  {
    q: 'Бесплатный ли замер?',
    a: 'Да, выезд замерщика и консультация — бесплатно. Также бесплатно готовим 3D-визуализацию.',
  },
  {
    q: 'Можно ли заказать в рассрочку?',
    a: 'Да, мы предлагаем рассрочку 0% без переплат. Условия обсуждаются при подписании договора.',
  },
  {
    q: 'Какие материалы вы используете?',
    a: 'ЛДСП класса E1 (Egger, Kronospan), МДФ с эмалью, шпон, кварцевые столешницы. Фурнитура Blum и Hettich.',
  },
  {
    q: 'Работаете ли вы по договору?',
    a: 'Да, мы работаем по официальному договору, в котором фиксируем стоимость, сроки и гарантийные обязательства.',
  },
  {
    q: 'Что если размеры не подойдут?',
    a: 'Замер делает наш специалист, поэтому размеры всегда точные. Если по нашей вине мебель не подойдёт — исправим за свой счёт.',
  },
  {
    q: 'Доставка и монтаж включены в стоимость?',
    a: 'Да, доставка и монтаж в пределах города включены в стоимость. За город — рассчитывается индивидуально.',
  },
  {
    q: 'В какие города вы доставляете и устанавливаете мебель?',
    a: 'Мы работаем в Альметьевске и по юго-востоку Татарстана: Лениногорск, Бугульма, Русский Акташ, Нурлат и другие населённые пункты. Доставка и монтаж по городу включены, за пределы города рассчитываются индивидуально.',
  },
  {
    q: 'Какая гарантия на мебель?',
    a: 'Гарантия 5 лет на мебель и фурнитуру. Гарантийное обслуживание — бесплатно.',
  },
]

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="py-20 bg-neutral-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-4">
            Часто задаваемые вопросы
          </h2>
          <p className="text-neutral-600">
            Ответы на то, что чаще всего спрашивают клиенты
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = open === i
            return (
              <div
                key={i}
                className="bg-white rounded-xl border border-neutral-200 overflow-hidden"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-neutral-50 transition"
                >
                  <span className="font-semibold text-neutral-900 pr-4">{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-neutral-500 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-5 text-neutral-600 leading-relaxed">
                      {faq.a}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
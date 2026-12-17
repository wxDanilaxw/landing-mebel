import { Home, Building2, Check } from 'lucide-react'

export default function Clients() {
  return (
    <section id="clients" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-4">
            Работаем с частными клиентами и бизнесом
          </h2>
          <p className="text-neutral-600 max-w-2xl mx-auto">
            Мебель на заказ для квартир, домов, офисов, кафе и салонов —
            в Альметьевске и по юго-востоку Татарстана
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-neutral-50 rounded-2xl p-8 border border-neutral-200">
            <div className="w-14 h-14 bg-amber-100 text-amber-700 rounded-xl flex items-center justify-center mb-5">
              <Home className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold text-neutral-900 mb-4">
              Частным клиентам
            </h3>
            <ul className="space-y-3 text-neutral-700">
              {[
                'Кухни, шкафы-купе, гардеробные, спальни, детские',
                'Индивидуальный проект под ваши размеры',
                'Бесплатный замер и 3D-визуализация',
                'Рассрочка 0% без переплат',
                'Гарантия 5 лет',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-neutral-900 text-white rounded-2xl p-8">
            <div className="w-14 h-14 bg-amber-600/30 text-amber-400 rounded-xl flex items-center justify-center mb-5">
              <Building2 className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Компаниям и бизнесу</h3>
            <ul className="space-y-3 text-neutral-200">
              {[
                'Офисы, кафе и рестораны, салоны, гостиницы, шоурумы',
                'Работа по договору с полным пакетом документов',
                'Корпоративная мебель по вашим брендбукам',
                'Соблюдение сроков и поэтапная приёмка',
                'Индивидуальные условия оплаты для юрлиц',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 text-center text-neutral-600 text-sm">
          Выезд замерщика бесплатно по Альметьевску и до 50 км от города
          (Лениногорск, Бугульма, Русский Акташ, Нурлат и др.)
        </div>
      </div>
    </section>
  )
}
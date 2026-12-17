import {
  Factory,
  Ruler,
  ShieldCheck,
  Leaf,
  FileText,
  Clock,
  Boxes,
  CreditCard,
} from 'lucide-react'

const items = [
  {
    icon: Factory,
    title: 'Собственное производство',
    text: 'Полный цикл — от замера до монтажа. Контролируем качество на каждом этапе.',
  },
  {
    icon: Ruler,
    title: 'Бесплатный замер и проект',
    text: 'Выезд замерщика и 3D-визуализация — бесплатно, без обязательств.',
  },
  {
    icon: ShieldCheck,
    title: 'Гарантия 5 лет',
    text: 'Официальный договор и гарантия на мебель и фурнитуру.',
  },
  {
    icon: Leaf,
    title: 'Экологичные материалы',
    text: 'ЛДСП и МДФ класса E1, фурнитура Blum и Hettich.',
  },
  {
    icon: FileText,
    title: 'Фиксированная смета',
    text: 'Цена прописана в договоре и не меняется после замера.',
  },
  {
    icon: Clock,
    title: 'Соблюдение сроков',
    text: 'Срок изготовления от 14 дней, прописан в договоре.',
  },
  {
    icon: Boxes,
    title: 'Индивидуальный проект',
    text: 'Учитываем размеры, стиль и пожелания под ваше пространство.',
  },
  {
    icon: CreditCard,
    title: 'Рассрочка 0%',
    text: 'Оплата частями без переплат и банковских процентов.',
  },
]

export default function Advantages() {
  return (
    <section id="advantages" className="py-20 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-4">
            Почему выбирают нас
          </h2>
          <p className="text-neutral-600 max-w-2xl mx-auto">
            Работаем на результат и делаем так, чтобы мебель служила годами
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, i) => {
            const Icon = item.icon
            return (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 border border-neutral-200 hover:border-amber-400 hover:shadow-lg transition"
              >
                <div className="w-12 h-12 bg-amber-100 text-amber-700 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-neutral-900 mb-2">{item.title}</h3>
                <p className="text-sm text-neutral-600 leading-relaxed">{item.text}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
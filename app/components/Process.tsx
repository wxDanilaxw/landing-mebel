import { PhoneCall, Ruler, PenTool, FileSignature, Factory, Truck, Wrench } from 'lucide-react'

const steps = [
  {
    icon: PhoneCall,
    title: 'Заявка и консультация',
    text: 'Оставляете заявку — мы звоним, отвечаем на вопросы и подбираем решение.',
    time: '15 минут',
  },
  {
    icon: Ruler,
    title: 'Бесплатный замер',
    text: 'Замерщик приезжает в удобное время, снимает размеры и уточняет детали.',
    time: '1–2 дня',
  },
  {
    icon: PenTool,
    title: 'Дизайн-проект и 3D',
    text: 'Готовим визуализацию и согласовываем материалы, цвета и фурнитуру.',
    time: '2–3 дня',
  },
  {
    icon: FileSignature,
    title: 'Договор и смета',
    text: 'Фиксируем стоимость, сроки и условия в официальном договоре.',
    time: '1 день',
  },
  {
    icon: Factory,
    title: 'Производство',
    text: 'Изготавливаем мебель на собственном производстве с контролем качества.',
    time: 'от 14 дней',
  },
  {
    icon: Truck,
    title: 'Доставка и монтаж',
    text: 'Привозим, собираем и подключаем технику. Убираем за собой.',
    time: '1 день',
  },
  {
    icon: Wrench,
    title: 'Гарантийное обслуживание',
    text: 'Гарантия 5 лет. Если что-то случится — приедем и починим.',
    time: '5 лет',
  },
]

export default function Process() {
  return (
    <section id="process" className="py-20 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-4">
            Как мы работаем
          </h2>
          <p className="text-neutral-600 max-w-2xl mx-auto">
            Прозрачный процесс от первого звонка до установки
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 border border-neutral-200 relative"
              >
                <div className="absolute -top-3 -left-3 w-8 h-8 bg-amber-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  {i + 1}
                </div>
                <div className="w-12 h-12 bg-amber-100 text-amber-700 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-neutral-900 mb-2">{step.title}</h3>
                <p className="text-sm text-neutral-600 leading-relaxed mb-3">{step.text}</p>
                <span className="inline-block text-xs font-medium bg-neutral-100 text-neutral-700 px-2 py-1 rounded">
                  {step.time}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
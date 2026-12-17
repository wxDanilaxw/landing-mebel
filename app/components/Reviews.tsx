import { Star, Quote } from 'lucide-react'

const reviews = [
  {
    name: 'Анна, Альметьевск',
    text: 'Заказывали кухню. Всё понравилось: замерщик приехал быстро, 3D-проект сделали за пару дней. Установили точно в срок. Цена не изменилась.',
    rating: 5,
    project: 'Кухня на заказ',
  },
  {
    name: 'Сергей, Лениногорск',
    text: 'Делали шкаф-купе в спальню. Качество отличное, фурнитура работает плавно. Монтажники аккуратные, всё убрали за собой.',
    rating: 5,
    project: 'Шкаф-купе',
  },
  {
    name: 'Елена, Бугульма',
    text: 'Заказывала детскую для сына. Очень довольна: учли все пожелания, использовали безопасные материалы. Сын в восторге!',
    rating: 5,
    project: 'Детская мебель',
  },
  {
    name: 'Дмитрий, Нурлат',
    text: 'Нужна была мебель в офис. Сделали быстро, без задержек. Сотрудники оценили удобство. Рекомендую!',
    rating: 5,
    project: 'Офисная мебель',
  },
]

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-4">
            Отзывы наших клиентов
          </h2>
          <p className="text-neutral-600 max-w-2xl mx-auto">
            Более 4 500 выполненных проектов и 98% довольных клиентов
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((r, i) => (
            <div
              key={i}
              className="bg-neutral-50 rounded-2xl p-6 border border-neutral-200 relative"
            >
              <Quote className="w-8 h-8 text-amber-200 mb-4" />
              <div className="flex gap-0.5 mb-3">
                {[...Array(r.rating)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-amber-500 text-amber-500" />
                ))}
              </div>
              <p className="text-sm text-neutral-700 leading-relaxed mb-4">
                {r.text}
              </p>
              <div className="border-t border-neutral-200 pt-3">
                <p className="font-semibold text-neutral-900 text-sm">{r.name}</p>
                <p className="text-xs text-neutral-500">{r.project}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
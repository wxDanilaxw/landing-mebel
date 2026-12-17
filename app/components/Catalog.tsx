import { ArrowRight } from 'lucide-react'

const categories = [
  {
    title: 'Кухни на заказ',
    price: 'от 80 000 ₽/п.м.',
    image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&q=80',
  },
  {
    title: 'Шкафы-купе и гардеробные',
    price: 'от 45 000 ₽',
    image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80',
  },
  {
    title: 'Мебель для спальни',
    price: 'от 60 000 ₽',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80',
  },
  {
    title: 'Мебель для гостиной',
    price: 'от 55 000 ₽',
    image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&q=80',
  },
  {
    title: 'Детская мебель',
    price: 'от 40 000 ₽',
    image: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=800&q=80',
  },
  {
    title: 'Мебель для ванной',
    price: 'от 30 000 ₽',
    image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80',
  },
  {
    title: 'Мебель для офиса',
    price: 'от 50 000 ₽',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
  },
  {
    title: 'Прихожие',
    price: 'от 35 000 ₽',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80',
  },
]

export default function Catalog() {
  return (
    <section id="catalog" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-4">
            Что мы изготавливаем
          </h2>
          <p className="text-neutral-600 max-w-2xl mx-auto">
            Мебель для всех комнат дома и офиса — по индивидуальным размерам
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, i) => (
            <a
              key={i}
              href="#lead-form"
              className="group relative rounded-2xl overflow-hidden h-64 block"
            >
              <div
                className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition duration-500"
                style={{ backgroundImage: `url(${cat.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/90 via-neutral-900/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                <h3 className="font-bold text-lg mb-1">{cat.title}</h3>
                <p className="text-sm text-amber-400 font-semibold mb-3">{cat.price}</p>
                <span className="inline-flex items-center gap-1 text-sm font-medium opacity-0 group-hover:opacity-100 transition">
                  Заказать <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
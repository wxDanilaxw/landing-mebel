'use client'

import { useState } from 'react'
import { ArrowRight } from 'lucide-react'

type Project = {
  title: string
  category: string
  price: string
  material: string
  image: string
}

const categories = ['Все', 'Кухни', 'Шкафы', 'Спальни', 'Гостиные', 'Детские']

const projects: Project[] = [
  {
    title: 'Кухня в современном стиле',
    category: 'Кухни',
    price: 'от 320 000 ₽',
    material: 'МДФ с эмалью, фурнитура Blum',
    image: 'https://images.unsplash.com/photo-1556909212-d5b604d0c90d?w=800&q=80',
  },
  {
    title: 'Угловая кухня с островом',
    category: 'Кухни',
    price: 'от 480 000 ₽',
    material: 'ЛДСП Egger, столешница из кварца',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
  },
  {
    title: 'Шкаф-купе в прихожую',
    category: 'Шкафы',
    price: 'от 95 000 ₽',
    material: 'ЛДСП Kronospan, зеркало',
    image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80',
  },
  {
    title: 'Гардеробная система',
    category: 'Шкафы',
    price: 'от 140 000 ₽',
    material: 'ЛДСП, алюминиевый профиль',
    image: 'https://images.unsplash.com/photo-1558997519-83ea9252edf8?w=800&q=80',
  },
  {
    title: 'Спальня с мягким изголовьем',
    category: 'Спальни',
    price: 'от 210 000 ₽',
    material: 'МДФ, экокожа',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80',
  },
  {
    title: 'Комплект мебели для спальни',
    category: 'Спальни',
    price: 'от 260 000 ₽',
    material: 'Шпон дуба, фурнитура Hettich',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80',
  },
  {
    title: 'Гостиная с ТВ-зоной',
    category: 'Гостиные',
    price: 'от 180 000 ₽',
    material: 'ЛДСП, МДФ, подсветка',
    image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&q=80',
  },
  {
    title: 'Стенка в гостиную',
    category: 'Гостиные',
    price: 'от 150 000 ₽',
    material: 'ЛДСП Egger, стекло',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
  },
  {
    title: 'Детская комната',
    category: 'Детские',
    price: 'от 120 000 ₽',
    material: 'ЛДСП класса E1, безопасная фурнитура',
    image: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=800&q=80',
  },
  {
    title: 'Детская с рабочим местом',
    category: 'Детские',
    price: 'от 145 000 ₽',
    material: 'МДФ, экокраска',
    image: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=800&q=80',
  },
]

export default function Portfolio() {
  const [active, setActive] = useState('Все')

  const filtered =
    active === 'Все' ? projects : projects.filter((p) => p.category === active)

  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-4">
            Примеры наших работ
          </h2>
          <p className="text-neutral-600 max-w-2xl mx-auto">
            Реальные проекты с ценами — чтобы вы понимали, что сколько стоит
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                active === cat
                  ? 'bg-amber-600 text-white'
                  : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p, i) => (
            <div
              key={i}
              className="group bg-neutral-50 rounded-2xl overflow-hidden border border-neutral-200 hover:shadow-xl transition"
            >
              <div
                className="h-56 bg-cover bg-center group-hover:scale-105 transition duration-500"
                style={{ backgroundImage: `url(${p.image})` }}
              />
              <div className="p-5">
                <div className="text-xs font-medium text-amber-600 mb-1">
                  {p.category}
                </div>
                <h3 className="font-bold text-neutral-900 mb-1">{p.title}</h3>
                <p className="text-sm text-neutral-500 mb-3">{p.material}</p>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-neutral-900">{p.price}</span>
                  <a
                    href="#lead-form"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-amber-600 hover:text-amber-700"
                  >
                    Хочу такой же <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
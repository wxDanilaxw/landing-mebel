'use client'

import { Phone } from 'lucide-react'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#" className="text-xl font-bold text-neutral-900">
          Мебель<span className="text-amber-600">Про</span>
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-neutral-700">
          <a href="#catalog" className="hover:text-amber-600 transition">Каталог</a>
          <a href="#production" className="hover:text-amber-600 transition">Производство</a>
          <a href="#process" className="hover:text-amber-600 transition">Как работаем</a>
          <a href="#portfolio" className="hover:text-amber-600 transition">Примеры работ</a>
          <a href="#calculator" className="hover:text-amber-600 transition">Калькулятор</a>
          <a href="#faq" className="hover:text-amber-600 transition">Вопросы</a>
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="tel:+79990000000"
            className="hidden lg:flex items-center gap-2 text-neutral-900 font-semibold hover:text-amber-600 transition"
          >
            <Phone className="w-4 h-4" />
            +7 (999) 000-00-00
          </a>
          <a
            href="#lead-form"
            className="bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition"
          >
            Рассчитать стоимость
          </a>
        </div>
      </div>
    </header>
  )
}
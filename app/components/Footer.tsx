import { Phone } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-neutral-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          <div>
            <div className="text-xl font-bold text-white mb-3">
              АРТ<span className="text-amber-500">-КЛЕНТИ</span>
            </div>
            <p className="text-sm leading-relaxed">
              Мебель и кухни на заказ для всех комнат дома и офиса. Собственное производство.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-3">Навигация</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#catalog" className="hover:text-amber-500 transition">Каталог</a></li>
              <li><a href="#production" className="hover:text-amber-500 transition">Производство</a></li>
              <li><a href="#portfolio" className="hover:text-amber-500 transition">Примеры работ</a></li>
              <li><a href="#calculator" className="hover:text-amber-500 transition">Калькулятор</a></li>
              <li><a href="#faq" className="hover:text-amber-500 transition">Вопросы</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-3">Контакты</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <a href="tel:+79003225677" className="hover:text-amber-500 transition">
                  +7 900 322-56-77
                </a>
              </li>
              <li>
                <a href="mailto:art-klenti@mail.ru" className="hover:text-amber-500 transition">
                  art-klenti@mail.ru
                </a>
              </li>
              <li>г. Альметьевск, ул. Ленина, 100</li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-3">Документы</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/privacy" className="hover:text-amber-500 transition">
                  Политика конфиденциальности
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-neutral-800 pt-6 text-sm text-center">
          © 2026 АРТ-КЛЕНТИ. Все права защищены.
        </div>
      </div>
    </footer>
  )
}
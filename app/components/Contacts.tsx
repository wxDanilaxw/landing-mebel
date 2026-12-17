import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react'

export default function Contacts() {
  return (
    <section id="contacts" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-4">
            Контакты
          </h2>
          <p className="text-neutral-600">Приезжайте в офис или свяжитесь удобным способом</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-amber-100 text-amber-700 rounded-xl flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <p className="font-semibold text-neutral-900 mb-1">Адрес офиса и производства</p>
                <p className="text-neutral-600">г. Москва, ул. Примерная, д. 1, стр. 2</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-amber-100 text-amber-700 rounded-xl flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <p className="font-semibold text-neutral-900 mb-1">Телефон</p>
                <a href="tel:+79990000000" className="text-neutral-600 hover:text-amber-600 transition">
                  +7 (999) 000-00-00
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-amber-100 text-amber-700 rounded-xl flex items-center justify-center shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <p className="font-semibold text-neutral-900 mb-1">Email</p>
                <a href="mailto:info@example.ru" className="text-neutral-600 hover:text-amber-600 transition">
                  info@example.ru
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-amber-100 text-amber-700 rounded-xl flex items-center justify-center shrink-0">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <p className="font-semibold text-neutral-900 mb-1">Режим работы</p>
                <p className="text-neutral-600">Пн–Сб: 9:00–20:00, Вс: 10:00–18:00</p>
              </div>
            </div>

            <div className="pt-4">
              <a
                href="https://wa.me/79990000000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-5 py-3 rounded-lg transition"
              >
                <MessageCircle className="w-5 h-5" />
                Написать в WhatsApp
              </a>
            </div>
          </div>

          {/* Карта */}
          <div className="rounded-2xl overflow-hidden border border-neutral-200 h-96 lg:h-auto">
            <iframe
              src="https://www.openstreetmap.org/export/embed.html?bbox=37.6173%2C55.7558%2C37.6273%2C55.7658&layer=mapnik"
              className="w-full h-full"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
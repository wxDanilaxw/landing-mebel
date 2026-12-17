import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react'

export default function Contacts() {
  return (
    <section id="contacts" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-4">
            Контакты
          </h2>
          <p className="text-neutral-600">
            Работаем в Альметьевске и по юго-востоку Татарстана — приезжайте в офис
            или свяжитесь удобным способом
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-amber-100 text-amber-700 rounded-xl flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <p className="font-semibold text-neutral-900 mb-1">Адрес офиса и производства</p>
                <p className="text-neutral-600">г. Альметьевск, ул. Ленина, д. 100</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-amber-100 text-amber-700 rounded-xl flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <p className="font-semibold text-neutral-900 mb-1">Телефон</p>
                <a href="tel:+79003225677" className="text-neutral-600 hover:text-amber-600 transition">
                  +7 900 322-56-77
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-amber-100 text-amber-700 rounded-xl flex items-center justify-center shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <p className="font-semibold text-neutral-900 mb-1">Email</p>
                <a href="mailto:art-klenti@mail.ru" className="text-neutral-600 hover:text-amber-600 transition">
                  art-klenti@mail.ru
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
                href="https://vk.ru/club239001534"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-3 rounded-lg transition"
              >
                <MessageCircle className="w-5 h-5" />
                Написать в ВК
              </a>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border-neutral-200 h-96 lg:h-auto">
            <iframe
              src="https://yandex.ru/map-widget/v1/?ll=52.2978%2C54.9014&z=15&text=Альметьевск%2C%20улица%20Ленина%2C%20100"
              className="w-full h-full"
              loading="lazy"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  )
}
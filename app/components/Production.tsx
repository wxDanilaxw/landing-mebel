import { Check } from 'lucide-react'

const stats = [
  { value: '12+', label: 'лет на рынке' },
  { value: '4 500+', label: 'выполненных проектов' },
  { value: '98%', label: 'довольных клиентов' },
]

const materials = [
  'ЛДСП класса E1 (Egger, Kronospan)',
  'МДФ с эмалью и шпоном',
  'Фурнитура Blum и Hettich',
  'Столешницы из кварцевого агломерата',
  'ЧПУ-раскрой и кромкооблицовка',
]

export default function Production() {
  return (
    <section id="production" className="py-20 bg-neutral-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Собственное производство полного цикла
            </h2>
            <p className="text-neutral-300 mb-8 leading-relaxed">
              Мы контролируем каждый этап — от раскроя до сборки. Современное
              оборудование и проверенные материалы позволяют гарантировать качество
              и соблюдать сроки.
            </p>

            <ul className="space-y-3 mb-10">
              {materials.map((m, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                  <span className="text-neutral-200">{m}</span>
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-3 gap-6">
              {stats.map((s, i) => (
                <div key={i}>
                  <div className="text-3xl lg:text-4xl font-bold text-amber-500">
                    {s.value}
                  </div>
                  <div className="text-sm text-neutral-400 mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div
              className="h-64 rounded-2xl bg-cover bg-center"
              style={{
                backgroundImage:
                  'url(https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80)',
              }}
            />
            <div
              className="h-64 rounded-2xl bg-cover bg-center mt-8"
              style={{
                backgroundImage:
                  'url(https://images.unsplash.com/photo-1565043666747-69f6646db940?w=800&q=80)',
              }}
            />
            <div
              className="h-64 rounded-2xl bg-cover bg-center -mt-8"
              style={{
                backgroundImage:
                  'url(https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80)',
              }}
            />
            <div
              className="h-64 rounded-2xl bg-cover bg-center"
              style={{
                backgroundImage:
                  'url(https://images.unsplash.com/photo-1513828583688-c52646db42da?w=800&q=80)',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
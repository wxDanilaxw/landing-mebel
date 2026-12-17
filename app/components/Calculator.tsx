'use client'

import { useState } from 'react'
import { Calculator as CalcIcon, CheckCircle2 } from 'lucide-react'

const furnitureTypes = [
  { value: 'kitchen', label: 'Кухня', basePrice: 80000, unit: 'п.м.' },
  { value: 'wardrobe', label: 'Шкаф-купе', basePrice: 45000, unit: 'шт.' },
  { value: 'bedroom', label: 'Спальня', basePrice: 60000, unit: 'шт.' },
  { value: 'living', label: 'Гостиная', basePrice: 55000, unit: 'шт.' },
  { value: 'kids', label: 'Детская', basePrice: 40000, unit: 'шт.' },
  { value: 'bathroom', label: 'Ванная', basePrice: 30000, unit: 'шт.' },
  { value: 'office', label: 'Офис', basePrice: 50000, unit: 'шт.' },
  { value: 'hallway', label: 'Прихожая', basePrice: 35000, unit: 'шт.' },
]

const materials = [
  { value: 'ldsp', label: 'ЛДСП (эконом)', multiplier: 1 },
  { value: 'mdf', label: 'МДФ с эмалью (стандарт)', multiplier: 1.4 },
  { value: 'veneer', label: 'Шпон (премиум)', multiplier: 1.8 },
]

const hardware = [
  { value: 'standard', label: 'Стандартная', multiplier: 1 },
  { value: 'premium', label: 'Blum / Hettich', multiplier: 1.3 },
]

const extras = [
  { value: 'lighting', label: 'Подсветка', price: 15000 },
  { value: 'softclose', label: 'Доводчики', price: 8000 },
  { value: 'glass', label: 'Стеклянные вставки', price: 12000 },
  { value: 'drawers', label: 'Доп. ящики', price: 10000 },
]

export default function Calculator() {
  const [type, setType] = useState(furnitureTypes[0].value)
  const [width, setWidth] = useState(3)
  const [material, setMaterial] = useState(materials[0].value)
  const [hardwareType, setHardwareType] = useState(hardware[0].value)
  const [selectedExtras, setSelectedExtras] = useState<string[]>([])

  const selectedType = furnitureTypes.find((t) => t.value === type)!
  const selectedMaterial = materials.find((m) => m.value === material)!
  const selectedHardware = hardware.find((h) => h.value === hardwareType)!

  const extrasSum = selectedExtras.reduce((sum, e) => {
    const extra = extras.find((x) => x.value === e)
    return sum + (extra?.price || 0)
  }, 0)

  const base = selectedType.basePrice * width
  const withMaterial = base * selectedMaterial.multiplier
  const withHardware = withMaterial * selectedHardware.multiplier
  const total = Math.round(withHardware + extrasSum)

  function toggleExtra(value: string) {
    setSelectedExtras((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    )
  }

  return (
    <section id="calculator" className="py-20 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-4">
            Рассчитайте стоимость
          </h2>
          <p className="text-neutral-600 max-w-2xl mx-auto">
            Интерактивный калькулятор даст примерную цену. Точная стоимость — после
            бесплатного замера.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Форма */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-6 lg:p-8 border border-neutral-200">
            <div className="space-y-6">
              {/* Тип мебели */}
              <div>
                <label className="block text-sm font-semibold text-neutral-900 mb-2">
                  Тип мебели
                </label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                >
                  {furnitureTypes.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Ширина */}
              <div>
                <label className="block text-sm font-semibold text-neutral-900 mb-2">
                  {type === 'kitchen' ? 'Длина кухни (погонных метров)' : 'Количество / размер'}
                </label>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min={1}
                    max={10}
                    step={0.5}
                    value={width}
                    onChange={(e) => setWidth(Number(e.target.value))}
                    className="flex-1 accent-amber-600"
                  />
                  <span className="w-24 text-center font-bold text-neutral-900 bg-neutral-100 px-3 py-1 rounded">
                    {width} {type === 'kitchen' ? 'п.м.' : 'шт.'}
                  </span>
                </div>
              </div>

              {/* Материал */}
              <div>
                <label className="block text-sm font-semibold text-neutral-900 mb-2">
                  Материал
                </label>
                <div className="grid sm:grid-cols-3 gap-2">
                  {materials.map((m) => (
                    <button
                      key={m.value}
                      type="button"
                      onClick={() => setMaterial(m.value)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium border transition ${
                        material === m.value
                          ? 'bg-amber-600 text-white border-amber-600'
                          : 'bg-white text-neutral-700 border-neutral-300 hover:border-amber-400'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Фурнитура */}
              <div>
                <label className="block text-sm font-semibold text-neutral-900 mb-2">
                  Фурнитура
                </label>
                <div className="grid sm:grid-cols-2 gap-2">
                  {hardware.map((h) => (
                    <button
                      key={h.value}
                      type="button"
                      onClick={() => setHardwareType(h.value)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium border transition ${
                        hardwareType === h.value
                          ? 'bg-amber-600 text-white border-amber-600'
                          : 'bg-white text-neutral-700 border-neutral-300 hover:border-amber-400'
                      }`}
                    >
                      {h.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Доп. опции */}
              <div>
                <label className="block text-sm font-semibold text-neutral-900 mb-2">
                  Доп. опции
                </label>
                <div className="grid sm:grid-cols-2 gap-2">
                  {extras.map((e) => (
                    <label
                      key={e.value}
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg border cursor-pointer transition ${
                        selectedExtras.includes(e.value)
                          ? 'border-amber-500 bg-amber-50'
                          : 'border-neutral-300 hover:border-amber-400'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={selectedExtras.includes(e.value)}
                        onChange={() => toggleExtra(e.value)}
                        className="accent-amber-600 w-4 h-4"
                      />
                      <span className="text-sm text-neutral-800">{e.label}</span>
                      <span className="ml-auto text-sm font-semibold text-neutral-600">
                        +{e.price.toLocaleString('ru-RU')} ₽
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Результат */}
          <div className="bg-neutral-900 text-white rounded-2xl p-6 lg:p-8 h-fit lg:sticky lg:top-24">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-amber-600 rounded-lg flex items-center justify-center">
                <CalcIcon className="w-5 h-5" />
              </div>
              <span className="font-semibold text-lg">Итого</span>
            </div>

            <div className="text-4xl font-bold text-amber-500 mb-2">
              {total.toLocaleString('ru-RU')} ₽
            </div>
            <p className="text-sm text-neutral-400 mb-6">
              Примерная стоимость. Точная — после замера.
            </p>

            <ul className="space-y-2 text-sm text-neutral-300 mb-8">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-500" />
                Бесплатный замер
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-500" />
                Фиксированная смета
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-500" />
                Рассрочка 0%
              </li>
            </ul>

            <a
              href={`#lead-form`}
              className="block w-full text-center bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 rounded-lg transition"
            >
              Получить точный расчёт
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
'use client'

import { useState } from 'react'
import { CheckCircle2, Phone } from 'lucide-react'
import { formatPhone, isValidPhone } from '../lib/format'

declare global {
  interface Window {
    ym?: (id: number, action: string, goal: string) => void
  }
}

export default function Hero() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('+7')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!isValidPhone(phone)) {
      setStatus('error')
      setErrorMsg('Введите номер полностью')
      return
    }
    setStatus('loading')
    setErrorMsg('')

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, source: 'hero' }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Ошибка отправки')

      window.ym?.(115165787, 'reachGoal', 'lead_submit')

      setStatus('success')
      setName('')
      setPhone('+7')
    } catch (err) {
      setStatus('error')
      setErrorMsg(err instanceof Error ? err.message : 'Что-то пошло не так')
    }
  }

  return (
    <section className="relative bg-neutral-900 text-white overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1556909212-d5b604d0c90d?w=1600&q=80)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-neutral-900 via-neutral-900/80 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-flex items-center gap-2 bg-amber-600/20 border border-amber-600/40 text-amber-400 text-sm font-medium px-3 py-1 rounded-full mb-6">
            Альметьевск и юго-восток Татарстана • Гарантия 5 лет
          </div>

          <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
            Мебель и кухни на заказ для всех комнат вашего дома
          </h1>

          <p className="text-lg text-neutral-300 mb-8 max-w-xl">
            Бесплатный замер, 3D-проект и изготовление от 14 дней. Работаем в Альметьевске,
            Лениногорске, Бугульме, Русском Акташе и по округу.
          </p>

          <div className="flex flex-wrap gap-4 mb-10">
            <div className="flex items-center gap-2 text-sm text-neutral-300">
              <CheckCircle2 className="w-5 h-5 text-amber-500" />
              Бесплатный замер
            </div>
            <div className="flex items-center gap-2 text-sm text-neutral-300">
              <CheckCircle2 className="w-5 h-5 text-amber-500" />
              3D-визуализация
            </div>
            <div className="flex items-center gap-2 text-sm text-neutral-300">
              <CheckCircle2 className="w-5 h-5 text-amber-500" />
              Срок от 14 дней
            </div>
          </div>

          <a
            href="tel:+79003225677"
            className="inline-flex items-center gap-3 text-white hover:text-amber-400 transition"
          >
            <Phone className="w-5 h-5" />
            <span className="text-2xl font-bold">+7 900 322-56-77</span>
          </a>
        </div>

        <div id="lead-form" className="bg-white text-neutral-900 rounded-2xl p-6 lg:p-8 shadow-2xl">
          <h2 className="text-2xl font-bold mb-2">Получите бесплатный расчёт</h2>
          <p className="text-neutral-600 mb-6">
            Оставьте заявку — перезвоним в течение 15 минут
          </p>

          {status === 'success' ? (
            <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
              <CheckCircle2 className="w-12 h-12 text-green-600 mx-auto mb-3" />
              <p className="font-semibold text-green-900 mb-1">Заявка отправлена!</p>
              <p className="text-sm text-green-700">Мы скоро свяжемся с вами.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">
                  Ваше имя
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Иван"
                  className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">
                  Телефон
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onFocus={() => {
                    if (phone === '+7') setPhone('+7')
                  }}
                  onChange={(e) => setPhone(formatPhone(e.target.value))}
                  placeholder="+7 (___) ___-__-__"
                  className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              {status === 'error' && (
                <p className="text-sm text-red-600">{errorMsg}</p>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full bg-amber-600 hover:bg-amber-700 disabled:bg-amber-400 text-white font-semibold py-3 rounded-lg transition"
              >
                {status === 'loading' ? 'Отправляем...' : 'Получить расчёт'}
              </button>

              <p className="text-xs text-neutral-500 text-center">
                Нажимая кнопку, вы соглашаетесь с{' '}
                <a href="/privacy" className="underline hover:text-amber-600">
                  политикой конфиденциальности
                </a>
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
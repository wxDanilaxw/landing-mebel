'use client'

import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { formatPhone, isValidPhone } from '../lib/format'

declare global {
  interface Window {
    ym?: (id: number, action: string, goal: string) => void
  }
}

const categories = [
  'Кухня',
  'Шкаф-купе / гардеробная',
  'Спальня',
  'Гостиная',
  'Детская',
  'Ванная',
  'Офис',
  'Прихожая',
  'Другое',
]

export default function CtaForm() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('+7')
  const [category, setCategory] = useState('')
  const [comment, setComment] = useState('')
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
        body: JSON.stringify({
          name,
          phone,
          category,
          comment,
          source: 'cta_form',
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Ошибка отправки')

      window.ym?.(115165787, 'reachGoal', 'lead_submit')

      setStatus('success')
      setName('')
      setPhone('+7')
      setCategory('')
      setComment('')
    } catch (err) {
      setStatus('error')
      setErrorMsg(err instanceof Error ? err.message : 'Что-то пошло не так')
    }
  }

  return (
    <section id="cta" className="py-20 bg-neutral-900 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Получите бесплатный дизайн-проект и расчёт
          </h2>
          <p className="text-neutral-300 max-w-2xl mx-auto">
            Оставьте заявку — перезвоним в течение 15 минут, ответим на вопросы и
            запишем на бесплатный замер.
          </p>
        </div>

        <div className="bg-white text-neutral-900 rounded-2xl p-6 lg:p-8 shadow-2xl">
          {status === 'success' ? (
            <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
              <CheckCircle2 className="w-14 h-14 text-green-600 mx-auto mb-4" />
              <p className="font-bold text-green-900 text-xl mb-1">Заявка отправлена!</p>
              <p className="text-green-700">Мы скоро свяжемся с вами.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">
                    Ваше имя *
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
                    Телефон *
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
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">
                  Что вас интересует?
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                >
                  <option value="">Выберите категорию</option>
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">
                  Комментарий (необязательно)
                </label>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  rows={3}
                  placeholder="Размеры, пожелания, сроки..."
                  className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none"
                />
              </div>

              {status === 'error' && (
                <p className="text-sm text-red-600">{errorMsg}</p>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full bg-amber-600 hover:bg-amber-700 disabled:bg-amber-400 text-white font-semibold py-4 rounded-lg transition text-lg"
              >
                {status === 'loading' ? 'Отправляем...' : 'Оставить заявку'}
              </button>

              <p className="text-xs text-neutral-500 text-center">
                Нажимая кнопку, вы соглашаетесь с{' '}
                <a href="/privacy" className="underline hover:text-amber-600">
                  политикой конфиденциальности
                </a>
                . Перезвоним в течение 15 минут.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
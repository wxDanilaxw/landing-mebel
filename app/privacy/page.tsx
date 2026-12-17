import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export const metadata = {
  title: 'Политика конфиденциальности | АРТ-КЛЕНТИ',
}

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-white py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-neutral-600 hover:text-amber-600 transition mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          На главную
        </Link>

        <h1 className="text-3xl font-bold text-neutral-900 mb-6">
          Политика конфиденциальности
        </h1>

        <div className="prose prose-neutral max-w-none space-y-4 text-neutral-700 leading-relaxed">
          <p>
            Настоящая политика конфиденциальности определяет порядок обработки и защиты
            персональных данных пользователей сайта АРТ-КЛЕНТИ (далее — Сайт).
          </p>

          <h2 className="text-xl font-semibold text-neutral-900 pt-4">1. Общие положения</h2>
          <p>
            Используя Сайт, вы соглашаетесь с условиями настоящей Политики. Если вы не
            согласны — пожалуйста, прекратите использование Сайта.
          </p>

          <h2 className="text-xl font-semibold text-neutral-900 pt-4">2. Какие данные мы собираем</h2>
          <p>
            При отправке формы заявки мы получаем имя, номер телефона и, при наличии,
            комментарий и выбранную категорию. Эти данные используются только для
            обработки вашей заявки и связи с вами.
          </p>

          <h2 className="text-xl font-semibold text-neutral-900 pt-4">3. Цели обработки</h2>
          <p>
            Мы обрабатываем данные для консультации, записи на замер и подготовки
            коммерческого предложения. Мы не передаём данные третьим лицам, кроме
            случаев, предусмотренных законодательством.
          </p>

          <h2 className="text-xl font-semibold text-neutral-900 pt-4">4. Контакты</h2>
          <p>
            По вопросам, связанным с обработкой персональных данных, вы можете
            связаться с нами по телефону +7 900 322-56-77 или по почте
            art-klenti@mail.ru.
          </p>
        </div>
      </div>
    </main>
  )
}
'use client'

import { useEffect, useState } from 'react'
import { Phone, ArrowUp } from 'lucide-react'

export default function FloatingButtons() {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    function onScroll() {
      setShowTop(window.scrollY > 600)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-3">
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Наверх"
          className="w-12 h-12 rounded-full bg-neutral-900 text-white shadow-lg flex items-center justify-center hover:bg-neutral-800 transition"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
      <a
        href="https://vk.ru/club239001534"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="ВКонтакте"
        className="w-12 h-12 rounded-full bg-blue-600 text-white shadow-lg flex items-center justify-center hover:bg-blue-700 transition"
      >
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current" aria-hidden="true">
          <path d="M12.785 16.241s.288-.032.436-.193c.136-.148.132-.427.132-.427s-.02-1.304.576-1.496c.588-.19 1.341 1.26 2.14 1.82.605.423 1.064.33 1.064.33l2.137-.03s1.117-.07.587-.96c-.043-.073-.308-.654-1.587-1.85-1.338-1.252-1.158-1.085.453-3.324.982-1.358 1.375-2.187 1.252-2.54-.117-.338-.84-.249-.84-.249l-2.405.015s-.178-.024-.31.056c-.13.079-.212.262-.212.262s-.382 1.03-.89 1.907c-1.07 1.85-1.499 1.948-1.674 1.832-.407-.266-.305-1.07-.305-1.64 0-1.784.267-2.527-.52-2.72-.26-.063-.45-.105-1.11-.112-.85-.01-1.566.003-1.973.203-.27.133-.48.43-.353.447.158.02.516.098.706.361.246.34.237 1.105.237 1.105s.142 2.1-.33 2.36c-.324.18-.77-.187-1.723-1.867-.49-.85-.86-1.79-.86-1.79s-.072-.178-.2-.274c-.155-.116-.372-.153-.372-.153l-2.285.015s-.343.01-.47.16c-.112.134-.009.41-.009.41s1.79 4.258 3.817 6.403c1.858 1.967 3.968 1.838 3.968 1.838l.962-.03z" />
        </svg>
      </a>
      <a
        href="tel:+79003225677"
        aria-label="Позвонить"
        className="w-12 h-12 rounded-full bg-amber-600 text-white shadow-lg flex items-center justify-center hover:bg-amber-700 transition"
      >
        <Phone className="w-6 h-6" />
      </a>
    </div>
  )
}
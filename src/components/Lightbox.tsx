import { useEffect, useRef } from 'react'
import { linkSm, toEmbed } from '../lib'

export default function Lightbox({ src, onClose }: { src: string | null; onClose: () => void }) {
  const boxRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!src) return
    const prev = document.activeElement as HTMLElement | null
    const html = document.documentElement
    const scrollbar = window.innerWidth - html.clientWidth
    html.style.overflow = 'hidden'
    document.body.style.paddingRight = `${scrollbar}px`
    closeRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') return onClose()
      if (e.key !== 'Tab') return
      const items = boxRef.current?.querySelectorAll<HTMLElement>('button, iframe')
      if (!items?.length) return
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      html.style.overflow = ''
      document.body.style.paddingRight = ''
      prev?.focus({ preventScroll: true })
    }
  }, [src, onClose])

  if (!src) return null

  return (
    <div
      ref={boxRef}
      role="dialog"
      aria-modal="true"
      aria-label="Просмотр видео"
      className="fade-in fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 md:p-10"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        className={`${linkSm} absolute right-3 top-[calc(env(safe-area-inset-top)+8px)] p-3 text-muted transition-colors hover:text-fg md:right-6 md:top-5`}
      >
        Закрыть ✕
      </button>
      <div className="aspect-video w-[min(100%,142svh)] overflow-hidden rounded-xl bg-black">
        <iframe
          src={toEmbed(src)}
          title="Видео"
          className="size-full"
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
          allowFullScreen
        />
      </div>
    </div>
  )
}

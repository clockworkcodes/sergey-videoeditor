import { useState } from 'react'
import { works, type Category } from '../data/content'
import { container, linkSm } from '../lib'
import { SectionHead } from './Sections'

const filters: ('Все' | Category)[] = ['Все', 'YouTube', 'Reels', 'Shorts', 'Коммерция']
const tones = ['#33404a', '#463a32', '#2f3d35', '#3b3546', '#463c3c', '#34404a']

export default function Works({ onPlay }: { onPlay: (src: string) => void }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>('Все')
  const list = filter === 'Все' ? works : works.filter((w) => w.category === filter)

  return (
    <section id="works" className={`${container} pt-28 md:pt-44`}>
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHead n="01" title="Избранные работы" />
        <div className="-mx-5 flex gap-5 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:gap-6 md:px-0 [&::-webkit-scrollbar]:hidden" role="group" aria-label="Фильтр работ">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`${linkSm} shrink-0 border-b py-2 transition-colors duration-300 ${
                filter === f ? 'border-fg text-fg' : 'border-transparent text-muted hover:text-fg'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-x-8 gap-y-14 md:mt-16 md:grid-cols-2 md:gap-y-20 md:pb-[100px] lg:gap-x-12">
        {list.map((w, i) => {
          const idx = works.indexOf(w)
          return (
            <article
              key={filter + w.title}
              className={`fade-in ${i % 2 ? 'md:translate-y-[100px]' : ''}`}
              style={{ animationDelay: `${i * 70}ms` }}
            >
              <button type="button" onClick={() => onPlay(w.video)} className="group block w-full text-left">
                <div className="relative aspect-video overflow-hidden rounded-xl border border-line bg-[#141414]">
                  {w.poster ? (
                    <img
                      src={w.poster}
                      alt=""
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div
                      className="size-full transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                      style={{
                        background: `radial-gradient(ellipse 80% 70% at 30% 40%, ${tones[idx % tones.length]} 0%, #0e0e0e 85%)`,
                      }}
                    />
                  )}
                  <span className={`${linkSm} absolute left-4 top-4 text-[10px] text-muted`}>
                    {String(idx + 1).padStart(2, '0')} — {w.category}
                  </span>
                  <span
                    className={`${linkSm} absolute bottom-4 right-4 text-[10px] text-fg opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100`}
                  >
                    Смотреть ↗
                  </span>
                </div>
                <p className="border-b border-line py-3.5 text-base font-normal text-fg md:text-[17px]">{w.title}</p>
                <p className="border-b border-line py-3 text-[13px] text-muted">
                  {w.client} / {w.niche} / {w.format}
                </p>
                <p className="py-3 text-[13px] text-muted">{w.result}</p>
              </button>
            </article>
          )
        })}
      </div>
    </section>
  )
}

import { Fragment } from 'react'
import { contact, hero, services, site, steps } from '../data/content'
import { btn, container, linkSm, tgLink } from '../lib'
import { PinIcon, TgIcon } from './Icons'

export function SectionHead({ n, title }: { n: string; title: string }) {
  return (
    <div className={`${linkSm} flex items-baseline gap-3 text-muted`}>
      <span>{n} /</span>
      <h2 className="font-normal text-fg">{title}</h2>
    </div>
  )
}

const ext = { target: '_blank', rel: 'noopener' } as const

export function Hero() {
  return (
    <section
      className={`${container} flex min-h-[calc(100svh-64px-88px)] flex-col justify-center py-14 md:min-h-[calc(100svh-72px-120px)]`}
    >
      <h1 className="max-w-[1240px] text-3xl font-normal leading-[1.22] tracking-[-0.01em] md:text-5xl lg:text-[54px]">
        {hero.title.map((line, i) => (
          <Fragment key={i}>
            {i > 0 && (
              <>
                <br className="hidden lg:block" />{' '}
              </>
            )}
            {line}
          </Fragment>
        ))}
      </h1>
      <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 text-[13px] text-muted md:mt-14">
        <span className="flex items-center gap-2">
          <PinIcon className="size-4" />
          {site.location}
        </span>
        <span className="hidden h-[1px] w-10 bg-white/15 sm:block" aria-hidden />
        <a href={tgLink} {...ext} className="flex items-center gap-2 text-fg transition-opacity hover:opacity-70">
          <TgIcon className="size-4 text-muted" />@{site.telegram}
        </a>
      </div>
    </section>
  )
}

const discuss = `${linkSm} whitespace-nowrap border-b border-line pb-1 text-fg transition-colors duration-300 hover:border-fg`

export function Services() {
  return (
    <section id="services" className={`${container} pt-32 md:pt-48`}>
      <SectionHead n="02" title="Услуги и форматы" />
      <ul id="price" className="mt-10 border-t border-line md:mt-14">
        {services.map((s) => (
          <li key={s.title} className="border-b border-line py-7 md:grid md:grid-cols-12 md:items-baseline md:gap-6 md:py-9">
            <h3 className="reveal text-lg font-normal md:col-span-4 md:text-2xl">{s.title}</h3>
            <p className="mt-2 text-[13px] text-muted md:col-span-3 md:mt-0">{s.note}</p>
            <div className="mt-5 flex items-baseline justify-between gap-4 md:col-span-5 md:mt-0 md:grid md:grid-cols-5 md:gap-6">
              <span className="text-[13px] text-muted md:col-span-2">{s.term}</span>
              <span className="text-[15px] text-fg md:col-span-2">{s.price}</span>
              <a href={tgLink} {...ext} className={`${discuss} md:justify-self-end`}>
                Обсудить ↗
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Process() {
  return (
    <section id="process" className={`${container} pt-32 md:pt-48`}>
      <SectionHead n="03" title="Процесс" />
      <ol className="mt-10 grid border-t border-line md:mt-14 lg:grid-cols-4">
        {steps.map((s, i) => (
          <li key={s.title} className="border-b border-line py-8 lg:border-b-0 lg:border-l lg:px-8 lg:py-10 lg:first:border-l-0 lg:first:pl-0">
            <span className={`${linkSm} text-muted`}>{String(i + 1).padStart(2, '0')}</span>
            <h3 className="reveal mt-5 text-lg font-normal lg:mt-8">{s.title}</h3>
            <p className="mt-3 max-w-[36ch] text-[13px] leading-relaxed text-muted">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function Contact() {
  return (
    <footer id="contact" className={`${container} pb-[calc(env(safe-area-inset-bottom)+32px)] pt-32 md:pt-48`}>
      <div className="border-t border-line pt-14 md:pt-24">
        <p className="reveal max-w-[21ch] text-3xl font-normal leading-[1.18] md:text-5xl lg:text-[64px]">{contact.title}</p>
        <a href={tgLink} {...ext} className={`${btn} mt-10 h-12 px-6 text-xs md:mt-14 md:h-14 md:px-8`}>
          {contact.button}
        </a>
        <div className="mt-14 flex flex-wrap gap-x-8 gap-y-4 text-[13px] md:mt-20">
          {site.email && (
            <a href={`mailto:${site.email}`} className="text-fg transition-opacity hover:opacity-70">
              {site.email}
            </a>
          )}
          {site.socials.map((s) => (
            <a key={s.href} href={s.href} {...ext} className="text-muted transition-colors hover:text-fg">
              {s.label} ↗
            </a>
          ))}
        </div>
      </div>
      <p className="mt-20 border-t border-line pt-6 text-[11px] text-muted md:mt-28">{site.copyright}</p>
    </footer>
  )
}

import { site } from './data/content'

export const tgLink = `https://t.me/${site.telegram}`

// Превращает обычную ссылку YouTube / Vimeo / Kinescope в адрес для iframe
export function toEmbed(url: string): string {
  const yt = url.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/)
  if (yt) return `https://www.youtube.com/embed/${yt[1]}?autoplay=1&rel=0&playsinline=1`
  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/)
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1`
  const kin = url.match(/kinescope\.io\/(?:embed\/)?([\w-]+)/)
  if (kin) return `https://kinescope.io/embed/${kin[1]}?autoplay=1`
  return url
}

export const container = 'mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:px-12'
export const btn =
  'inline-flex items-center justify-center rounded-[7px] bg-white text-black font-medium uppercase tracking-[0.18em] transition-opacity duration-300 hover:opacity-75'
export const linkSm = 'text-[11px] uppercase tracking-[0.2em]'

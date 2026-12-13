import { showreel } from '../data/content'
import { container, linkSm } from '../lib'
import { PlayIcon } from './Icons'

export default function Showreel({ onPlay }: { onPlay: (src: string) => void }) {
  return (
    <section className={container} aria-label="Шоурил">
      <button
        type="button"
        onClick={() => onPlay(showreel.video)}
        aria-label="Смотреть шоурил"
        className="group relative block aspect-video w-full overflow-hidden rounded-2xl border border-line"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 50% 45%, #2b3237 0%, #16191c 45%, #070707 100%)',
        }}
      >
        <span
          className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,.75) 100%)' }}
          aria-hidden
        />
        <span className={`${linkSm} absolute left-4 top-4 text-[10px] text-muted md:left-6 md:top-6`}>
          {showreel.label}
        </span>
        <span className={`${linkSm} absolute bottom-4 right-4 text-[10px] text-muted md:bottom-6 md:right-6`}>
          {showreel.duration}
        </span>

        <span className="absolute left-1/2 top-1/2 grid size-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-reel/90 transition-transform duration-500 ease-out group-hover:scale-105 md:size-36">
          <svg viewBox="0 0 100 100" className="absolute inset-0 size-full animate-spin-slow" aria-hidden>
            <defs>
              <path id="reel-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
            </defs>
            <text fill="#fff" fontSize="8" fontFamily="IBM Plex Mono, monospace">
              <textPath href="#reel-circle" textLength="238" lengthAdjust="spacing">
                SHOWREEL • SHOWREEL • SHOWREEL •{' '}
              </textPath>
            </text>
          </svg>
          <PlayIcon className="size-6 translate-x-[2px] text-white md:size-8" />
        </span>
      </button>
    </section>
  )
}

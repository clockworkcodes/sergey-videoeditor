import { useCallback, useEffect, useState } from 'react'
import Header from './components/Header'
import Lightbox from './components/Lightbox'
import { Contact, Hero, Process, Services } from './components/Sections'
import Showreel from './components/Showreel'
import Works from './components/Works'

export default function App() {
  const [video, setVideo] = useState<string | null>(null)
  const close = useCallback(() => setVideo(null), [])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))),
      { rootMargin: '0px 0px -10% 0px' },
    )
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <div id="top">
      <div className="grain" aria-hidden />
      <Header />
      <main>
        <Hero />
        <Showreel onPlay={setVideo} />
        <Works onPlay={setVideo} />
        <Services />
        <Process />
      </main>
      <Contact />
      <Lightbox src={video} onClose={close} />
    </div>
  )
}

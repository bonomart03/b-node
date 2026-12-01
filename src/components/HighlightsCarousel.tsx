import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { highlights, projects } from '../data'
import { useInViewAnimation } from '../hooks/useInViewAnimation'

// Sistemas con deploy público propio (excluye demos servidos desde este sitio).
const liveCount = projects.filter((p) => p.live?.startsWith('http')).length

// Tripled for a seamless infinite loop.
const items = [...highlights, ...highlights, ...highlights]
const CARD = 427.5
const GAP = 24
const STEP = CARD + GAP
const START = highlights.length // begin in the middle copy

function QuoteMark() {
  return (
    <svg
      width="28"
      height="24"
      viewBox="0 0 28 24"
      fill="none"
      className="mb-5 text-[#0D212C]/20"
    >
      <path
        d="M0 24V13.5C0 6 4.5 1 12 0l1.5 3C9 4.5 6.5 7 6 10h5v14H0zm16 0V13.5C16 6 20.5 1 28 0l1.5 3C25 4.5 22.5 7 22 10h5v14H16z"
        fill="currentColor"
      />
    </svg>
  )
}

export function HighlightsCarousel() {
  const anim = useInViewAnimation()
  const [index, setIndex] = useState(START)
  const [animate, setAnimate] = useState(true)
  const paused = useRef(false)

  // Auto-advance.
  useEffect(() => {
    const id = setInterval(() => {
      if (!paused.current) setIndex((i) => i + 1)
    }, 3000)
    return () => clearInterval(id)
  }, [])

  // Seamlessly reset when reaching a boundary copy.
  useEffect(() => {
    if (index >= START + highlights.length) {
      const t = setTimeout(() => {
        setAnimate(false)
        setIndex(START)
      }, 800)
      return () => clearTimeout(t)
    }
    if (index < START) {
      const t = setTimeout(() => {
        setAnimate(false)
        setIndex(START + highlights.length - 1)
      }, 800)
      return () => clearTimeout(t)
    }
  }, [index])

  useEffect(() => {
    if (!animate) {
      const t = requestAnimationFrame(() => setAnimate(true))
      return () => cancelAnimationFrame(t)
    }
  }, [animate])

  return (
    <section ref={anim.ref} className="w-full overflow-hidden py-20">
      {/* Header */}
      <div className="mb-10 px-6 md:ml-auto md:max-w-4xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2
            className={`text-[32px] font-normal leading-[1.1] tracking-tight text-[#0D212C] md:text-[40px] lg:text-[44px] ${anim.className}`}
          >
            Lo que <span className="font-serif">construyo</span>
          </h2>
          <div
            className={`flex items-center gap-2 ${anim.className}`}
            style={{ animationDelay: '0.1s' }}
          >
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
            <span className="text-sm font-medium text-slate-900">
              {liveCount} sistemas en producción
            </span>
          </div>
        </div>
      </div>

      {/* Track */}
      <div
        className="px-6"
        onMouseEnter={() => (paused.current = true)}
        onMouseLeave={() => (paused.current = false)}
      >
        <div
          className="flex gap-6"
          style={{
            transform: `translateX(calc(50% - ${CARD / 2}px - ${index * STEP}px))`,
            transition: animate
              ? 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)'
              : 'none',
          }}
        >
          {items.map((h, i) => (
            <article
              key={i}
              className="shrink-0 rounded-[32px] bg-white px-6 py-8 md:rounded-[40px] md:pl-10 md:pr-24"
              style={{
                width: `min(${CARD}px, calc(100vw - 48px))`,
                boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
              }}
            >
              <QuoteMark />
              <p className="text-base leading-relaxed text-[#0D212C]">{h.text}</p>
              <div className="mt-6 flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-[#051A24] text-sm font-semibold text-white">
                  {h.project
                    .split(' ')
                    .map((w) => w[0])
                    .join('')
                    .slice(0, 2)}
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#0D212C]">{h.project}</p>
                  <p className="text-sm text-[#051A24]/60">↳ {h.tag}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="mt-10 flex justify-center gap-3">
        <button
          type="button"
          aria-label="Anterior"
          onClick={() => setIndex((i) => i - 1)}
          className="grid h-12 w-12 place-items-center rounded-full border border-[#0D212C]/20 text-[#0D212C] transition-colors hover:bg-[#0D212C]/5"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Siguiente"
          onClick={() => setIndex((i) => i + 1)}
          className="grid h-12 w-12 place-items-center rounded-full border border-[#0D212C]/20 text-[#0D212C] transition-colors hover:bg-[#0D212C]/5"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  )
}

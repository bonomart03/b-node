import { useEffect, useRef, useState } from 'react'
import { Quote } from 'lucide-react'
import { statement, projects } from '../data'
import { useInViewAnimation } from '../hooks/useInViewAnimation'

// Splits the quote so the accent word renders in the serif font.
function AccentQuote() {
  const { quote, accent } = statement
  const parts = quote.split(accent)
  return (
    <>
      {parts[0]}
      <span className="font-serif">{accent}</span>
      {parts[1]}
    </>
  )
}

export function StatementSection() {
  const anim = useInViewAnimation()
  const imgWrapRef = useRef<HTMLDivElement | null>(null)
  const [offset, setOffset] = useState(0)

  // Parallax: translate the image based on its position within the viewport.
  useEffect(() => {
    const el = imgWrapRef.current
    if (!el) return
    let raf = 0
    let visible = false

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), {
      threshold: 0,
    })
    io.observe(el)

    const update = () => {
      raf = 0
      if (!visible) return
      const rect = el.getBoundingClientRect()
      const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height)
      const clamped = Math.min(Math.max(progress, 0), 1)
      setOffset((clamped - 0.5) * 200) // max offset 200px
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    update()
    return () => {
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section ref={anim.ref} className="mx-auto max-w-2xl px-6 py-12">
      <Quote
        className={`mb-6 h-6 w-6 text-slate-900 ${anim.className}`}
        style={{ animationDelay: '0.1s' }}
      />
      <p
        className={`text-[32px] font-normal leading-[1.1] tracking-tight text-[#0D212C] md:text-[40px] lg:text-[44px] ${anim.className}`}
        style={{ animationDelay: '0.2s' }}
      >
        <AccentQuote />
      </p>
      <p
        className={`mt-4 text-sm italic text-[#273C46] ${anim.className}`}
        style={{ animationDelay: '0.3s' }}
      >
        {statement.author}
      </p>

      <div
        ref={imgWrapRef}
        className={`mt-10 overflow-hidden rounded-2xl shadow-lg ${anim.className}`}
        style={{ animationDelay: '0.5s' }}
      >
        <img
          src={projects[0].image}
          alt={projects[0].name}
          loading="lazy"
          className="w-full max-w-xs object-cover"
          style={{
            transform: `translateY(${offset * 0.15}px) scale(1.15)`,
            willChange: 'transform',
          }}
        />
      </div>
    </section>
  )
}

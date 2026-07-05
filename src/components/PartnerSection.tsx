import { useCallback, useRef, useState } from 'react'
import { Button } from './Button'
import { projects, studio, whatsappLink } from '../data'
import { useInViewAnimation } from '../hooks/useInViewAnimation'

type Trail = { id: number; x: number; y: number; rot: number; src: string }

// Screenshots de los proyectos, para la estela que sigue al mouse.
const trailImages = projects.filter((p) => p.image).map((p) => p.image as string)


export function PartnerSection() {
  const anim = useInViewAnimation()
  const [trails, setTrails] = useState<Trail[]>([])
  const lastSpawn = useRef(0)
  const counter = useRef(0)

  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const now = performance.now()
    if (now - lastSpawn.current < 80) return
    lastSpawn.current = now

    const rect = e.currentTarget.getBoundingClientRect()
    const id = counter.current++
    const trail: Trail = {
      id,
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      rot: Math.random() * 20 - 10,
      src: trailImages[id % trailImages.length],
    }
    setTrails((prev) => [...prev, trail])
    setTimeout(() => {
      setTrails((prev) => prev.filter((t) => t.id !== id))
    }, 1000)
  }, [])

  return (
    <section className="w-full px-6 py-12">
      <div
        ref={anim.ref}
        onMouseMove={onMove}
        className={`relative mx-auto max-w-7xl overflow-hidden rounded-[40px] bg-white py-48 ${anim.className}`}
        style={{ boxShadow: '0 4px 40px rgba(5,26,36,0.06)' }}
      >
        {trails.map((t) => (
          <img
            key={t.id}
            src={t.src}
            alt=""
            aria-hidden
            className="pointer-events-none absolute z-0 h-28 w-40 rounded-xl object-cover shadow-lg"
            style={{
              left: t.x,
              top: t.y,
              transform: `translate(-50%, -50%) rotate(${t.rot}deg)`,
              animation: 'partnerTrail 1000ms ease-out forwards',
            }}
          />
        ))}

        <div className="relative z-10 flex flex-col items-center text-center">
          <h2 className="mb-12 font-serif text-[48px] text-[#0D212C] md:text-[64px] lg:text-[80px]">
            Trabajemos juntos
          </h2>
          <Button href={whatsappLink} className="pl-2">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-white/15 text-sm font-semibold">
              {studio.initial}
            </span>
            Empezá una conversación
          </Button>
        </div>
      </div>

      <style>{`
        @keyframes partnerTrail {
          0% { opacity: 0.9; transform: translate(-50%, -50%) rotate(var(--r,0)) scale(1); }
          100% { opacity: 0; transform: translate(-50%, -50%) scale(0.6); }
        }
      `}</style>
    </section>
  )
}

import { Button } from './components/Button'
import { StatementSection } from './components/StatementSection'
import { ServicesSection } from './components/ServicesSection'
import { HighlightsCarousel } from './components/HighlightsCarousel'
import { ProjectsSection } from './components/ProjectsSection'
import { PartnerSection } from './components/PartnerSection'
import { AgentsSection } from './components/AgentsSection'
import { Footer } from './components/Footer'
import { CopyrightBar } from './components/CopyrightBar'
import { BottomNav } from './components/BottomNav'
import { studio, intro, projects, whatsappLink } from './data'

// Duplicado para el loop infinito del marquee (translateX 0 → -50%).
const marqueeProjects = [...projects, ...projects]

function Hero() {
  return (
    <section className="mx-auto max-w-[440px] px-6 pt-12 md:pt-16">
      <p
        className="mb-4 animate-fade-in-up font-serif text-[32px] font-semibold tracking-tight text-[#051A24] md:text-[40px] lg:text-[44px]"
        style={{ animationDelay: '0.1s' }}
      >
        {studio.name}
      </p>
      <p
        className="mb-2 animate-fade-in-up font-mono text-xs text-[#051A24] md:text-sm"
        style={{ animationDelay: '0.2s' }}
      >
        {studio.tagline}
      </p>

      <h1
        className="animate-fade-in-up whitespace-nowrap text-[32px] font-normal leading-[1.1] tracking-tight text-[#0D212C] md:text-[40px] lg:text-[44px]"
        style={{ animationDelay: '0.3s' }}
      >
        Construyo la próxima <span className="font-serif">ola,</span>
        <br />
        del <span className="font-serif">modo audaz.</span>
      </h1>

      <div
        className="mt-5 flex animate-fade-in-up flex-col gap-6 text-sm leading-relaxed text-[#051A24] md:mt-6 md:text-base"
        style={{ animationDelay: '0.4s' }}
      >
        {intro.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      <div
        className="mt-5 flex animate-fade-in-up flex-col gap-3 md:mt-6 md:flex-row md:gap-4"
        style={{ animationDelay: '0.5s' }}
      >
        <Button href={whatsappLink} variant="primary">
          Empezá una conversación
        </Button>
        <Button href="#agentes" variant="secondary">
          Ver agentes de IA
        </Button>
      </div>
    </section>
  )
}

function Marquee() {
  return (
    <div className="mb-16 mt-16 w-full overflow-hidden md:mt-20">
      <div className="flex w-max animate-marquee">
        {marqueeProjects.map((p, i) => (
          <a
            key={i}
            href={p.live ?? p.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ver ${p.name}`}
            className="group relative mx-3 block h-[280px] w-[440px] shrink-0 overflow-hidden rounded-2xl shadow-lg md:h-[440px] md:w-[700px]"
            style={{
              background: `linear-gradient(135deg, ${p.accentFrom}, ${p.accentTo})`,
            }}
          >
            {p.image ? (
              <img
                src={p.image}
                alt={p.name}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
            ) : (
              <div className="grid h-full w-full place-items-center px-8 text-center">
                <span className="font-serif text-4xl text-white md:text-6xl">{p.name}</span>
              </div>
            )}
            {/* Etiqueta con el nombre del proyecto */}
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-black/70 to-transparent px-5 pb-4 pt-10">
              <span className="text-sm font-semibold text-white md:text-base">{p.name}</span>
              <span className="text-xs text-white/70 transition-transform group-hover:translate-x-0.5">
                Ver →
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}

export default function App() {
  return (
    <main className="overflow-x-hidden pb-28">
      <Hero />
      <Marquee />
      <AgentsSection />
      <StatementSection />
      <ServicesSection />
      <HighlightsCarousel />
      <ProjectsSection />
      <PartnerSection />
      <Footer />
      <CopyrightBar />
      <BottomNav />
    </main>
  )
}

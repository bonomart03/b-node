import { ArrowUpRight, Github } from 'lucide-react'
import { projects, type Project } from '../data'
import { useInViewAnimation } from '../hooks/useInViewAnimation'

function ProjectVisual({ project }: { project: Project }) {
  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl shadow-lg"
      style={{
        background: `linear-gradient(135deg, ${project.accentFrom}, ${project.accentTo})`,
      }}
    >
      {/* Browser chrome */}
      <div className="flex items-center gap-1.5 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-white/25" />
        <span className="h-3 w-3 rounded-full bg-white/25" />
        <span className="h-3 w-3 rounded-full bg-white/25" />
      </div>

      {project.image ? (
        <img
          src={project.image}
          alt={project.name}
          loading="lazy"
          className="h-[calc(100%-2.75rem)] w-full object-cover object-top"
        />
      ) : (
        <div className="relative flex h-[calc(100%-2.75rem)] flex-col items-center justify-center overflow-hidden px-8 text-center">
          {/* Subtle decorative grid so the panel never reads as empty */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />
          <span className="relative font-serif text-5xl font-semibold text-white md:text-7xl">
            {project.name}
          </span>
          <div className="relative mt-5 flex flex-wrap justify-center gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-medium text-white/90"
              >
                {t}
              </span>
            ))}
          </div>
          <span className="relative mt-5 text-xs font-medium uppercase tracking-wider text-white/60">
            Código disponible en GitHub
          </span>
        </div>
      )}
    </div>
  )
}

function ProjectItem({ project, delay }: { project: Project; delay: number }) {
  const anim = useInViewAnimation()
  return (
    <div ref={anim.ref} className={anim.className} style={{ animationDelay: `${delay}s` }}>
      <div className="mb-6 ml-20 md:ml-28">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="font-serif text-2xl font-semibold text-[#051A24] md:text-3xl">
            {project.name}
          </h3>
          <div className="flex items-center gap-2">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Código de ${project.name} en GitHub`}
              className="grid h-8 w-8 place-items-center rounded-full border border-[#051A24]/15 text-[#051A24] transition-colors hover:bg-[#051A24]/5"
            >
              <Github className="h-4 w-4" />
            </a>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-[#051A24]/15 px-3 py-1.5 text-xs font-medium text-[#051A24] transition-colors hover:bg-[#051A24]/5"
              >
                Ver demo <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
        <p className="mt-2 max-w-xl text-sm text-[#051A24]/70 md:text-base">
          {project.description}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-full bg-[#051A24]/5 px-2.5 py-1 text-xs font-medium text-[#051A24]/70"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
      <ProjectVisual project={project} />
    </div>
  )
}

export function ProjectsSection() {
  return (
    <section id="projects" className="mx-auto max-w-[1200px] px-6 py-12">
      <div className="flex flex-col gap-16 md:gap-20">
        {projects.map((p, i) => (
          <ProjectItem key={p.name} project={p} delay={0.1 * (i % 3)} />
        ))}
      </div>
    </section>
  )
}

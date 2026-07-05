import { ArrowUpRight } from 'lucide-react'
import { Button } from './Button'
import { studio, whatsappLink } from '../data'

// El "Contacto" del footer queda como email; los botones de conversación van a WhatsApp.
const mailto = `mailto:${studio.email}?subject=${encodeURIComponent('Hablemos de un proyecto')}`

const linkClass =
  'text-base text-[#051A24] transition-opacity hover:opacity-70'

export function Footer() {
  return (
    <footer className="mx-auto w-full max-w-[1200px] px-6 py-12">
      <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <Button href={whatsappLink}>Empezá una conversación</Button>

        <div className="flex items-start gap-6">
          <ArrowUpRight className="mt-1 h-5 w-5 text-[#051A24]" />
          <div className="flex flex-col gap-2">
            <a href="#projects" className={linkClass}>
              Proyectos
            </a>
            <a href="#projects" className={linkClass}>
              Servicios
            </a>
            <a href={mailto} className={linkClass}>
              Contacto
            </a>
          </div>
          <div className="flex flex-col gap-2">
            <a
              href={studio.github}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              GitHub
            </a>
            <a
              href={studio.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

import { Button } from './Button'
import { services, whatsappLink } from '../data'
import { useInViewAnimation } from '../hooks/useInViewAnimation'


export function ServicesSection() {
  const anim = useInViewAnimation()

  return (
    <section ref={anim.ref} className="w-full px-6 py-12">
      <div className="grid grid-cols-1 gap-8 md:ml-auto md:max-w-4xl md:grid-cols-2">
        {services.map((s, i) => {
          const dark = s.variant === 'dark'
          return (
            <div
              key={s.title}
              className={`rounded-[40px] pb-10 pl-10 pr-10 pt-3 md:pr-24 ${anim.className} ${
                dark ? 'bg-[#051A24]' : 'bg-white'
              }`}
              style={{
                animationDelay: `${0.1 * (i + 1)}s`,
                boxShadow: dark
                  ? 'inset 0 2px 20px rgba(255,255,255,0.06), 0 20px 40px rgba(5,26,36,0.25)'
                  : '0 4px 16px rgba(0,0,0,0.08)',
              }}
            >
              <p
                className={`mt-8 text-[22px] font-medium ${
                  dark ? 'text-[#F6FCFF]' : 'text-[#0D212C]'
                }`}
              >
                {s.title}
              </p>
              <div
                className={`mt-3 text-sm leading-relaxed ${
                  dark ? 'text-[#E0EBF0]' : 'text-[#051A24]/70'
                }`}
              >
                {s.description.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>

              <div className="mt-8">
                <p
                  className={`text-2xl font-medium ${
                    dark ? 'text-[#F6FCFF]' : 'text-[#0D212C]'
                  }`}
                >
                  {s.price}
                </p>
                <p
                  className={`text-sm ${dark ? 'text-[#E0EBF0]/70' : 'text-[#051A24]/50'}`}
                >
                  {s.priceNote}
                </p>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href={whatsappLink} variant={dark ? 'primary' : 'tertiary'}>
                  {s.primaryLabel}
                </Button>
                {s.secondaryLabel && (
                  <Button href="#projects" variant="secondary">
                    {s.secondaryLabel}
                  </Button>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

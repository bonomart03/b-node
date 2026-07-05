import { Button } from './Button'
import { studio, whatsappLink } from '../data'


export function BottomNav() {
  return (
    <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2">
      <div
        className="flex items-center gap-3 rounded-full bg-white px-3 py-2 pl-6"
        style={{
          boxShadow:
            '0 1px 2px 0 rgba(5,26,36,0.1), 0 8px 24px 0 rgba(5,26,36,0.12), inset 0 2px 8px 0 rgba(255,255,255,0.6)',
        }}
      >
        <span className="font-serif text-2xl font-semibold text-[#051A24]">
          {studio.initial}
        </span>
        <Button href={whatsappLink}>Empezá una conversación</Button>
      </div>
    </div>
  )
}

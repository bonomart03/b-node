import { studio } from '../data'

export function CopyrightBar() {
  return (
    <div className="mx-auto w-full max-w-[1200px] px-6 py-4">
      <div className="flex items-center justify-between text-sm text-[#051A24]">
        <span>{studio.legalName}</span>
        <span>{studio.location}</span>
      </div>
    </div>
  )
}

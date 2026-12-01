import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Bike,
  Bot,
  CircleCheck,
  Clock,
  Database,
  FastForward,
  Pause,
  Play,
  RotateCcw,
  Scissors,
  Search,
  ShieldCheck,
  SkipBack,
  SkipForward,
  TriangleAlert,
  User,
  Wrench,
} from 'lucide-react'
import { agentPrinciples, agentRules, scenarios, type Scenario, type Step } from '../agents'
import { whatsappLink } from '../data'
import { useInViewAnimation } from '../hooks/useInViewAnimation'
import { Button } from './Button'

const tabIcons: Record<string, typeof Bot> = {
  barberia: Scissors,
  rotiseria: Bike,
  prospeccion: Search,
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Tiempo que se queda en un paso: lo suficiente para leer su explicación. */
const readingTime = (step: Step, speed: number) =>
  Math.min(2200 + step.explain.length * 22, 7000) / speed

// ---------------------------------------------------------------------------
// Chat
// ---------------------------------------------------------------------------

function ChatItem({ step, n, active }: { step: Step; n: number; active: boolean }) {
  const ring = active ? 'ring-2 ring-emerald-400/80 ring-offset-2 ring-offset-[#efeae2]' : ''

  if (step.kind === 'tool' && step.tool) {
    const ok = step.tool.status === 'ok'
    return (
      <div className={`animate-chat-in rounded-xl bg-[#0D212C] px-3.5 py-3 font-mono text-[11.5px] leading-relaxed text-slate-200 shadow-sm md:text-xs ${ring}`}>
        <div className="mb-1.5 flex flex-wrap items-center gap-2">
          <span className="grid h-5 w-5 place-items-center rounded bg-white/10 text-[10px] text-white/70">{n}</span>
          <Wrench className="h-3.5 w-3.5 text-sky-300" />
          <span className="text-sky-300">herramienta</span>
          <span className="font-semibold text-white">{step.tool.name}</span>
          <span
            className={`ml-auto rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
              ok ? 'bg-emerald-400/15 text-emerald-300' : 'bg-rose-400/15 text-rose-300'
            }`}
          >
            {ok ? 'ok' : 'conflicto'}
          </span>
        </div>
        <p className="text-slate-400">
          <span className="text-slate-500">→ </span>
          {step.tool.args}
        </p>
        <p className={ok ? 'text-emerald-300' : 'text-rose-300'}>
          <span className="text-slate-500">← </span>
          {step.tool.result}
        </p>
      </div>
    )
  }

  if (step.kind === 'event') {
    return (
      <div className="flex justify-center">
        <div className={`animate-chat-in inline-flex items-center gap-2 rounded-full bg-amber-100 px-3.5 py-1.5 text-xs font-medium text-amber-900 shadow-sm ${ring}`}>
          <Clock className="h-3.5 w-3.5" />
          {step.text}
        </div>
      </div>
    )
  }

  const isUser = step.kind === 'user'
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`animate-chat-in max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[13.5px] leading-snug text-[#111b21] shadow-sm md:max-w-[80%] ${
          isUser ? 'rounded-tr-sm bg-[#d9fdd3]' : 'rounded-tl-sm bg-white'
        } ${ring}`}
      >
        {!isUser && (
          <p className="mb-1 flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
            <Bot className="h-3 w-3" /> Agente IA
          </p>
        )}
        <p className="whitespace-pre-line">{step.text}</p>
        <p className="mt-1 text-right text-[10px] text-black/40">
          #{n}
          {step.time ? ` · ${step.time}` : ''}
          {isUser ? ' ✓✓' : ''}
        </p>
      </div>
    </div>
  )
}

function TypingIndicator() {
  return (
    <div className="flex justify-start">
      <div className="flex items-center gap-1 rounded-2xl rounded-tl-sm bg-white px-4 py-3 shadow-sm">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-1.5 w-1.5 animate-bounce rounded-full bg-black/40"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  )
}

function ToolWorking() {
  return (
    <div className="flex items-center gap-2 px-1 font-mono text-[11px] text-black/45">
      <span className="h-2 w-2 animate-pulse rounded-full bg-sky-500" />
      el agente está usando una herramienta del sistema…
    </div>
  )
}

// ---------------------------------------------------------------------------
// Player: chat + panel explicativo
// ---------------------------------------------------------------------------

function ScenarioPlayer({ scenario, autoStart }: { scenario: Scenario; autoStart: boolean }) {
  const steps = scenario.steps
  const total = steps.length
  const [idx, setIdx] = useState(() => (prefersReducedMotion() ? total : 1))
  const [playing, setPlaying] = useState(() => !prefersReducedMotion())
  const [speed, setSpeed] = useState(1)
  const chatRef = useRef<HTMLDivElement>(null)
  const timelineRef = useRef<HTMLOListElement>(null)

  // Avance automático
  useEffect(() => {
    if (!playing || !autoStart) return
    if (idx >= total) {
      setPlaying(false)
      return
    }
    const t = setTimeout(() => setIdx((i) => i + 1), readingTime(steps[idx - 1], speed))
    return () => clearTimeout(t)
  }, [playing, autoStart, idx, total, steps, speed])

  // Scroll interno del chat y de la línea de tiempo (sin mover la página)
  useEffect(() => {
    const chat = chatRef.current
    if (chat) chat.scrollTo({ top: chat.scrollHeight, behavior: 'smooth' })
    const list = timelineRef.current
    const item = list?.children[idx - 1] as HTMLElement | undefined
    if (list && item) list.scrollTo({ top: item.offsetTop - list.clientHeight / 2, behavior: 'smooth' })
  }, [idx])

  const current = steps[Math.max(idx - 1, 0)]
  const next = steps[idx]
  const waiting = playing && autoStart && idx < total

  // Estado del sistema acumulado + claves cambiadas en el paso actual
  const { state, changed } = useMemo(() => {
    const acc: Record<string, string> = {}
    steps.slice(0, idx).forEach((s) => Object.assign(acc, s.state))
    return { state: acc, changed: new Set(Object.keys(current.state ?? {})) }
  }, [steps, idx, current])

  const go = (n: number) => {
    setPlaying(false)
    setIdx(Math.min(Math.max(n, 1), total))
  }

  const ctrl =
    'grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white transition-colors hover:bg-white/10 disabled:opacity-30'

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
      {/* ------------------------------ Chat ------------------------------ */}
      <div className="flex h-[520px] flex-col overflow-hidden rounded-3xl bg-[#efeae2] shadow-2xl md:h-[640px]">
        <div className="flex items-center gap-3 bg-[#0D212C] px-4 py-3">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 text-white">
            <Bot className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">{scenario.chat.name}</p>
            <p className="truncate text-xs text-emerald-300/90">
              {waiting && next?.kind === 'agent' ? 'escribiendo…' : scenario.chat.subtitle}
            </p>
          </div>
          <span className="ml-auto hidden items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[11px] text-white/70 sm:flex">
            <User className="h-3 w-3" /> {scenario.chat.userLabel}
          </span>
        </div>

        <div ref={chatRef} className="flex flex-1 flex-col gap-2.5 overflow-y-auto px-3 py-4 md:px-4">
          {steps.slice(0, idx).map((s, i) => (
            <ChatItem key={i} step={s} n={i + 1} active={i === idx - 1} />
          ))}
          {waiting && next?.kind === 'agent' && <TypingIndicator />}
          {waiting && next?.kind === 'tool' && <ToolWorking />}
          {idx >= total && (
            <div className="mt-2 flex justify-center">
              <button
                type="button"
                onClick={() => {
                  setIdx(1)
                  setPlaying(true)
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#0D212C] px-4 py-2 text-xs font-medium text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Ver de nuevo
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ------------------------- Panel explicativo ------------------------- */}
      <div className="flex min-w-0 flex-col gap-4">
        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 md:p-6">
          <div className="flex items-center justify-between gap-3 text-xs text-white/60">
            <span className="font-mono uppercase tracking-wider">Qué está pasando</span>
            <span className="font-mono">
              Paso {idx} de {total}
            </span>
          </div>
          <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-emerald-400 transition-all duration-500"
              style={{ width: `${(idx / total) * 100}%` }}
            />
          </div>

          <div key={idx} className="animate-chat-in mt-5 min-h-[150px]">
            <p className="flex items-center gap-2 text-sm font-semibold text-emerald-300">
              <StepIcon step={current} />
              {current.label}
            </p>
            <p className="mt-2 text-[15px] leading-relaxed text-white/90 md:text-base">{current.explain}</p>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <button type="button" aria-label="Paso anterior" className={ctrl} onClick={() => go(idx - 1)} disabled={idx <= 1}>
              <SkipBack className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label={playing ? 'Pausar' : 'Reproducir'}
              className="grid h-11 w-11 place-items-center rounded-full bg-white text-[#051A24] transition-transform hover:scale-105"
              onClick={() => {
                if (idx >= total) setIdx(1)
                setPlaying((p) => !p || idx >= total)
              }}
            >
              {playing && idx < total ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
            <button type="button" aria-label="Paso siguiente" className={ctrl} onClick={() => go(idx + 1)} disabled={idx >= total}>
              <SkipForward className="h-4 w-4" />
            </button>
            <button
              type="button"
              className="ml-1 inline-flex h-10 items-center gap-1.5 rounded-full border border-white/15 px-3 text-xs font-medium text-white hover:bg-white/10"
              onClick={() => setSpeed((s) => (s === 1 ? 2 : 1))}
            >
              <FastForward className="h-3.5 w-3.5" /> {speed}×
            </button>
            <button
              type="button"
              className="inline-flex h-10 items-center rounded-full border border-white/15 px-3 text-xs font-medium text-white hover:bg-white/10"
              onClick={() => go(total)}
            >
              Ver todo
            </button>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {/* Línea de tiempo */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-4">
            <p className="mb-2 px-1 font-mono text-xs uppercase tracking-wider text-white/60">Línea de tiempo</p>
            <ol ref={timelineRef} className="relative max-h-[230px] space-y-0.5 overflow-y-auto pr-1">
              {steps.map((s, i) => {
                const state = i < idx - 1 ? 'done' : i === idx - 1 ? 'active' : 'todo'
                return (
                  <li key={i}>
                    <button
                      type="button"
                      onClick={() => go(i + 1)}
                      className={`flex w-full items-start gap-2 rounded-lg px-2 py-1.5 text-left text-xs transition-colors ${
                        state === 'active'
                          ? 'bg-emerald-400/15 text-white'
                          : state === 'done'
                            ? 'text-white/70 hover:bg-white/5'
                            : 'text-white/35 hover:bg-white/5'
                      }`}
                    >
                      <span className="mt-px w-5 shrink-0 font-mono text-[10px] text-white/40">{i + 1}</span>
                      <StepIcon step={s} />
                      <span className="leading-snug">{s.label}</span>
                    </button>
                  </li>
                )
              })}
            </ol>
          </div>

          {/* Estado del sistema */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-4">
            <p className="mb-2 flex items-center gap-1.5 px-1 font-mono text-xs uppercase tracking-wider text-white/60">
              <Database className="h-3.5 w-3.5" /> Estado del sistema
            </p>
            {Object.keys(state).length === 0 ? (
              <p className="px-1 text-xs text-white/40">Todavía sin cambios.</p>
            ) : (
              <dl className="max-h-[230px] space-y-1 overflow-y-auto pr-1">
                {Object.entries(state).map(([k, v]) => {
                  const isNew = changed.has(k)
                  return (
                    <div
                      key={k}
                      className={`rounded-lg px-2 py-1.5 text-xs transition-colors ${isNew ? 'bg-emerald-400/15' : ''}`}
                    >
                      <dt className="flex items-center gap-1.5 text-white/50">
                        {isNew && <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />}
                        {k}
                      </dt>
                      <dd className="font-medium text-white">{v}</dd>
                    </div>
                  )
                })}
              </dl>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function StepIcon({ step }: { step: Step }) {
  const cls = 'mt-px h-3.5 w-3.5 shrink-0'
  if (step.kind === 'user') return <User className={`${cls} text-lime-300`} />
  if (step.kind === 'agent') return <Bot className={`${cls} text-emerald-300`} />
  if (step.kind === 'event') return <Clock className={`${cls} text-amber-300`} />
  return step.tool?.status === 'error' ? (
    <TriangleAlert className={`${cls} text-rose-300`} />
  ) : (
    <Wrench className={`${cls} text-sky-300`} />
  )
}

// ---------------------------------------------------------------------------
// Sección
// ---------------------------------------------------------------------------

export function AgentsSection() {
  const anim = useInViewAnimation()
  const [active, setActive] = useState(scenarios[0].id)
  const scenario = scenarios.find((s) => s.id === active) ?? scenarios[0]

  // El chat arranca recién cuando el reproductor entra en pantalla.
  const playerRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = playerRef.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setVisible(true), { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section id="agentes" className="w-full px-3 py-12 md:px-6">
      <div className="mx-auto max-w-[1240px] overflow-hidden rounded-[32px] bg-[#051A24] px-5 py-14 text-white md:rounded-[48px] md:px-12 md:py-20">
        {/* Encabezado */}
        <div ref={anim.ref} className={`max-w-3xl ${anim.className}`}>
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-mono text-xs uppercase tracking-wider text-emerald-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            Agentes de IA
          </p>
          <h2 className="mt-5 text-[34px] font-normal leading-[1.05] tracking-tight md:text-[52px]">
            Agentes que no solo responden: <span className="font-serif text-emerald-300">operan</span> tu sistema.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">
            Un chatbot contesta preguntas. Un agente <strong className="font-medium text-white">hace el trabajo</strong>: consulta
            tu base de datos, reserva, cobra, avisa a tus clientes y resuelve problemas, siempre con datos reales y con
            tu aprobación en lo importante. Mirá tres conversaciones completas, paso a paso.
          </p>
        </div>

        {/* Cómo funciona */}
        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {agentPrinciples.map((p, i) => (
            <div key={p.title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <p className="font-mono text-xs text-emerald-300">0{i + 1}</p>
              <p className="mt-2 text-lg font-medium">{p.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-white/65">{p.text}</p>
            </div>
          ))}
        </div>

        {/* Escenarios */}
        <div ref={playerRef} className="mt-16">
          <div role="tablist" aria-label="Ejemplos de agentes" className="flex gap-2 overflow-x-auto pb-1">
            {scenarios.map((s) => {
              const Icon = tabIcons[s.id] ?? Bot
              const on = s.id === active
              return (
                <button
                  key={s.id}
                  role="tab"
                  aria-selected={on}
                  type="button"
                  onClick={() => setActive(s.id)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
                    on ? 'bg-white text-[#051A24]' : 'border border-white/15 text-white/80 hover:bg-white/10'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {s.tab}
                </button>
              )
            })}
          </div>

          <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-full bg-emerald-400/15 px-2.5 py-1 font-medium text-emerald-300">
                  {scenario.badge}
                </span>
                <a
                  href={scenario.basedOn.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-white/15 px-2.5 py-1 text-white/70 hover:bg-white/10"
                >
                  {scenario.basedOn.label} <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
              <h3 className="mt-3 text-2xl font-medium leading-tight md:text-3xl">{scenario.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65 md:text-base">{scenario.context}</p>
            </div>
            <div className="flex max-w-md flex-wrap gap-1.5 lg:justify-end">
              {scenario.tools.map((t) => (
                <span key={t} className="rounded-md bg-white/[0.06] px-2 py-1 font-mono text-[11px] text-sky-200/90">
                  {t}()
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <ScenarioPlayer key={scenario.id} scenario={scenario} autoStart={visible} />
          </div>

          {/* Referencias de lectura */}
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-white/55">
            <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded-sm bg-[#d9fdd3]" /> Mensaje de la persona</span>
            <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded-sm bg-white" /> Respuesta del agente</span>
            <span className="inline-flex items-center gap-1.5"><Wrench className="h-3.5 w-3.5 text-sky-300" /> El agente usa una función del sistema</span>
            <span className="inline-flex items-center gap-1.5"><TriangleAlert className="h-3.5 w-3.5 text-rose-300" /> Algo falló y el agente lo resuelve</span>
            <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-amber-300" /> Evento programado</span>
          </div>
        </div>

        {/* Reglas */}
        <div className="mt-16 grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-300">
              <ShieldCheck className="h-4 w-4" /> Bajo control
            </p>
            <h3 className="mt-3 text-2xl font-medium leading-tight md:text-3xl">
              Autonomía, pero con reglas que no se rompen.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-white/65 md:text-base">
              Un agente útil es uno en el que podés confiar. Por eso cada agente se construye sobre las reglas del
              sistema, no por encima de ellas.
            </p>
          </div>
          <ul className="grid gap-2.5">
            {agentRules.map((r) => (
              <li key={r} className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm leading-relaxed text-white/85">
                <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                {r}
              </li>
            ))}
          </ul>
        </div>

        {/* CTA */}
        <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl bg-gradient-to-br from-emerald-400/15 to-sky-400/10 p-6 md:flex-row md:items-center md:p-8">
          <div>
            <p className="text-xl font-medium md:text-2xl">¿Qué haría un agente en tu negocio?</p>
            <p className="mt-1 text-sm text-white/65">
              Contame cómo trabajás hoy y te muestro qué partes se pueden delegar a un agente.
            </p>
          </div>
          <Button href={whatsappLink} variant="secondary" target="_blank">
            Quiero mi agente <ArrowUpRight className="h-4 w-4" />
          </Button>
        </div>

        <p className="mt-6 text-xs leading-relaxed text-white/40">
          Las conversaciones son ejemplos reconstruidos para mostrar cómo trabaja cada agente; los nombres de clientes y
          comercios son ficticios. En «Operaciones del negocio», las acciones (despacho, bonos, avisos, liquidaciones)
          ya existen en La Vieja Estación; el agente que las coordina por chat es una propuesta de integración.
        </p>
      </div>
    </section>
  )
}

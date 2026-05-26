import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import {
  Database, Warehouse, BarChart3, LayoutDashboard, Check, X,
  TrendingDown, DollarSign, Users, Shield, Zap,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { DotGridBackground } from '@/components/atoms'
import { SectionHeader } from '@/components/molecules'
import { Button } from '@/components/ui/button'
import { IndustryTabsCompact } from '@/components/tabs-organisms'
import { useGsapContext } from '@/hooks/use-gsap'

/* ============ DpHero ============ */
export function DpHero() {
  const sectionRef = useRef<HTMLElement | null>(null)
  useGsapContext(sectionRef, () => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.7, immediateRender: false } })
    tl.fromTo('.dp-hero-heading > *', { y: 16, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08 })
      .fromTo('.dp-hero-cta-group > *', { y: 12, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08 }, '-=0.3')
  })
  return (
    <section ref={sectionRef} className="relative isolate overflow-hidden bg-background">
      <DotGridBackground />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 -z-[5] h-[509px] w-[1068px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-90 will-change-transform [background:radial-gradient(50%_50%_at_50%_50%,rgb(255_255_255/1)_58.65%,rgb(255_255_255/0)_100%)]"
      ></div>
      <div className="relative mx-auto w-full max-w-page-frame px-4 md:px-8 lg:px-12 py-24 lg:py-32">
        <SectionHeader
          eyebrow="Data Platform"
          parts={[{ text: 'Turn operations into a' }, { text: 'system of intelligence' }]}
          subtitle="Every operation — from contracts and orders to production, logistics, and costs — generates data. INVO captures, structures, and transforms that data into real-time insights you can act on."
          revealClass="dp-hero-heading"
          maxWidth="max-w-[680px]"
        >
          <p className="font-sans text-sm font-medium leading-[1.3] tracking-[-0.14px] text-text-muted-alt">
            No spreadsheets. No manual reporting. Full visibility.
          </p>
          <div className="dp-hero-cta-group flex flex-wrap items-center justify-center gap-3">
            <Button className="h-12 px-6 text-base font-medium">See dashboards</Button>
            <Button variant="secondary" className="h-12 px-6 text-base font-medium">Book a demo</Button>
          </div>
        </SectionHeader>
      </div>
    </section>
  )
}

/* ============ DpHowItWorks ============ */
const HOW_STEPS = [
  { num: '01', Icon: Database, title: 'Data capture', bullets: ['Contracts and pricing', 'Orders and demand', 'Production and logistics', 'Costs and labor'] },
  { num: '02', Icon: Warehouse, title: 'Data Warehouse', bullets: ['Centralized in one system', 'Cleaned and validated', 'Standardized across sites', 'Connected across ops & finance'], highlight: 'One structured source of truth' },
  { num: '03', Icon: BarChart3, title: 'Analytics', bullets: ['Cost drivers', 'Inefficiencies', 'Contract profitability', 'SLA risks'] },
  { num: '04', Icon: LayoutDashboard, title: 'Dashboards', bullets: ['Operational dashboards', 'Financial dashboards', 'Contract-level reporting'] },
]
export function DpHowItWorks() {
  const sectionRef = useRef<HTMLElement | null>(null)
  useGsapContext(sectionRef, () => {
    const tl = gsap.timeline({
      defaults: { ease: 'power2.out', duration: 0.6 },
      scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', toggleActions: 'play none none none', once: true },
    })
    tl.fromTo('.dp-how-heading > *', { y: 16, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, immediateRender: false })
      .fromTo('.dp-how-step', { y: 24, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.12, immediateRender: false }, '-=0.3')
  })
  return (
    <section ref={sectionRef} className="relative bg-background py-16 lg:py-24">
      <div className="mx-auto w-full max-w-landing px-4 md:px-8">
        <SectionHeader
          eyebrow="How it works"
          parts={[{ text: 'From raw operations to ', dim: true }, { text: 'business decisions' }]}
          headingLayout="inline"
          revealClass="dp-how-heading"
          maxWidth="max-w-[680px]"
        />
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {HOW_STEPS.map((step) => (
            <article key={step.num} className="dp-how-step relative flex flex-col gap-5 overflow-hidden rounded-section border border-border-light bg-card p-6 shadow-card-inner">
              <div className="flex items-center justify-between">
                <span className="font-display text-display-2xs leading-none tracking-[-0.84px] text-foreground/30">{step.num}</span>
                <span className="flex size-10 items-center justify-center rounded-card bg-brand-bg-light text-brand">
                  <step.Icon strokeWidth={1.5} className="size-5" />
                </span>
              </div>
              <h3 className="font-display text-display-3xs text-foreground">{step.title}</h3>
              <ul className="flex flex-col gap-2">
                {step.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2 font-sans text-sm leading-[1.4] tracking-[-0.14px] text-text-muted-alt">
                    <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand"></span>
                    {bullet}
                  </li>
                ))}
              </ul>
              {step.highlight && (
                <p className="mt-auto rounded-card border border-brand/30 bg-brand-bg-light px-3 py-2 font-sans text-xs font-medium leading-[1.3] text-brand">
                  {step.highlight}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ============ DpDataWarehouse ============ */
const happensItems = ['Automatically collected from all modules', 'Cleaned and validated', 'Structured into a shared schema', 'Connected across contracts, operations, and finance']
const enablesItems = ['Cross-site analysis', 'Contract-level profitability tracking', 'Full traceability from order to invoice']
const withoutItems = ['Excel exports', 'Manual reconciliation', 'Conflicting data across teams']
const withItems = ['One dataset', 'One logic', 'One source of truth']

export function DpDataWarehouse() {
  const sectionRef = useRef<HTMLElement | null>(null)
  useGsapContext(sectionRef, () => {
    const tl = gsap.timeline({
      defaults: { ease: 'power2.out', duration: 0.6 },
      scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', toggleActions: 'play none none none', once: true },
    })
    tl.fromTo('.dp-dw-heading > *', { y: 16, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, immediateRender: false })
      .fromTo('.dp-dw-card', { y: 24, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, immediateRender: false }, '-=0.2')
  })
  const checkLi = (item: string, strong = false) => (
    <li key={item} className={cn('flex items-start gap-3 font-sans text-base leading-[1.4] tracking-[-0.16px] text-foreground', strong && 'font-medium')}>
      <span className={cn('mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full', strong ? 'bg-brand' : 'bg-brand-bg-light')}>
        <Check strokeWidth={3} className={cn('size-3', strong ? 'text-white' : 'text-brand')} />
      </span>
      {item}
    </li>
  )
  return (
    <section ref={sectionRef} className="relative bg-surface-tint py-16 lg:py-24">
      <div className="mx-auto w-full max-w-landing px-4 md:px-8">
        <SectionHeader
          eyebrow="Data warehouse"
          parts={[{ text: 'Centralized, structured, ', dim: true }, { text: 'ready for analysis' }]}
          headingLayout="inline"
          revealClass="dp-dw-heading"
          maxWidth="max-w-[680px]"
        />
        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-6">
          <article className="dp-dw-card flex flex-col gap-5 rounded-section border border-border-light bg-card p-8">
            <h3 className="font-display text-display-3xs text-foreground">What happens to your data</h3>
            <ul className="flex flex-col gap-3">{happensItems.map((i) => checkLi(i))}</ul>
          </article>
          <article className="dp-dw-card flex flex-col gap-5 rounded-section border border-border-light bg-card p-8">
            <h3 className="font-display text-display-3xs text-foreground">What this enables</h3>
            <ul className="flex flex-col gap-3">{enablesItems.map((i) => checkLi(i))}</ul>
          </article>
          <article className="dp-dw-card flex flex-col gap-5 rounded-section border border-border-light bg-card p-8">
            <h3 className="font-display text-display-3xs text-foreground/40">Without INVO</h3>
            <ul className="flex flex-col gap-3">
              {withoutItems.map((item) => (
                <li key={item} className="flex items-start gap-3 font-sans text-base leading-[1.4] tracking-[-0.16px] text-text-muted-alt">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-border-light">
                    <X strokeWidth={3} className="size-3 text-text-muted" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </article>
          <article className="dp-dw-card flex flex-col gap-5 overflow-hidden rounded-section border border-brand bg-card p-8 drop-shadow-order-glow">
            <h3 className="font-display text-display-3xs text-brand">With INVO</h3>
            <ul className="flex flex-col gap-3">{withItems.map((i) => checkLi(i, true))}</ul>
          </article>
        </div>
      </div>
    </section>
  )
}

/* ============ DpDashboards ============ */
type IndKey = 'catering' | 'facility' | 'transport'
interface KpiCard { title: string; metrics: { value: string; label: string }[]; description: string }
const dashIndustries: Record<IndKey, KpiCard[]> = {
  catering: [
    { title: 'Diet & Demand', metrics: [{ value: '12,450', label: 'meals/day' }, { value: '98.2%', label: 'diet accuracy' }, { value: '↓ 3.1%', label: 'waste' }], description: 'Patient nutrition demand and diet compliance tracking' },
    { title: 'Production', metrics: [{ value: '6', label: 'sites active' }, { value: '94.7%', label: 'on-time' }, { value: '23', label: 'batches/day' }], description: 'Real-time production planning and execution monitoring' },
    { title: 'Cost & Margin', metrics: [{ value: '€2.84', label: 'avg cost/meal' }, { value: '+6.2pp', label: 'margin' }, { value: '€1.2M', label: 'savings' }], description: 'Cost breakdown by contract, site, and service line' },
    { title: 'Complaints & SLA', metrics: [{ value: '0.3%', label: 'complaint rate' }, { value: '97.8%', label: 'SLA' }, { value: '↓ 42%', label: 'vs LY' }], description: 'Service quality and SLA performance tracking' },
  ],
  facility: [
    { title: 'Contract Performance', metrics: [{ value: '34', label: 'active contracts' }, { value: '96.4%', label: 'SLA' }, { value: '€8.2M', label: 'revenue' }], description: 'Contract-level performance and revenue tracking' },
    { title: 'Operations', metrics: [{ value: '1,240', label: 'tasks/week' }, { value: '89%', label: 'first-time fix' }, { value: '↑ 15%', label: 'efficiency' }], description: 'Operational task execution and resource utilization' },
    { title: 'Cost Structure', metrics: [{ value: '€4.12/sqm', label: 'avg' }, { value: '↓ 8%', label: 'labor cost' }, { value: '92%', label: 'budget adherence' }], description: 'Cost analysis across service categories and sites' },
    { title: 'Incident & SLA', metrics: [{ value: '12', label: 'open incidents' }, { value: '4.2h', label: 'avg response' }, { value: '98.1%', label: 'resolved' }], description: 'Incident management and SLA compliance' },
  ],
  transport: [
    { title: 'Transport Operations', metrics: [{ value: '342', label: 'trips/day' }, { value: '97.1%', label: 'on-time' }, { value: '↓ 12%', label: 'idle time' }], description: 'Real-time transport scheduling and execution' },
    { title: 'Fleet & Resources', metrics: [{ value: '48', label: 'vehicles' }, { value: '91%', label: 'utilization' }, { value: '€0.82/km', label: 'avg' }], description: 'Fleet performance and resource allocation' },
    { title: 'Contract Profitability', metrics: [{ value: '18', label: 'contracts' }, { value: '+5.4pp', label: 'margin' }, { value: '€3.1M', label: 'annual' }], description: 'Contract-level profitability and margin analysis' },
    { title: 'Compliance & SLA', metrics: [{ value: '99.2%', label: 'compliance' }, { value: '2.8h', label: 'avg response' }, { value: '96.5%', label: 'SLA met' }], description: 'Regulatory compliance and SLA performance' },
  ],
}
export function DpDashboards() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [activeIndustry, setActiveIndustry] = useState<IndKey>('catering')
  const firstRun = useRef(true)
  const currentCards = dashIndustries[activeIndustry]

  useGsapContext(sectionRef, () => {
    const tl = gsap.timeline({
      defaults: { ease: 'power2.out', duration: 0.6 },
      scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', toggleActions: 'play none none none', once: true },
    })
    tl.fromTo('.dp-dash-heading > *', { y: 16, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, immediateRender: false })
      .fromTo('.dp-dash-card', { y: 24, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, immediateRender: false }, '-=0.2')
  })

  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false
      return
    }
    if (typeof window === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.killTweensOf('.dp-dash-card')
    gsap.fromTo('.dp-dash-card', { y: -16, opacity: 0, scale: 0.97 }, { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: 'power2.out', stagger: 0.1 })
  }, [activeIndustry])

  return (
    <section ref={sectionRef} className="relative bg-background py-16 lg:py-24">
      <div className="mx-auto w-full max-w-landing px-4 md:px-8">
        <SectionHeader
          eyebrow="Dashboards & Analytics"
          parts={[{ text: 'Understand your business ', dim: true }, { text: 'in real time' }]}
          subtitle="All data is transformed into dashboards designed for operations, finance, and management."
          headingLayout="inline"
          revealClass="dp-dash-heading"
          maxWidth="max-w-[680px]"
        >
          <IndustryTabsCompact value={activeIndustry} onValueChange={(v) => setActiveIndustry(v as IndKey)} />
        </SectionHeader>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {currentCards.map((card) => (
            <article
              key={card.title}
              className="dp-dash-card flex flex-col gap-5 rounded-section border border-border-light bg-card p-6 shadow-card-inner transition-all duration-300 ease-smooth hover:-translate-y-1 hover:border-brand/30 hover:drop-shadow-[0_8px_20px_-6px_rgba(232,38,27,0.2)]"
            >
              <h3 className="font-sans text-base font-medium leading-[1.3] tracking-[-0.16px] text-foreground">{card.title}</h3>
              <ul className="flex flex-col gap-2">
                {card.metrics.map((m) => (
                  <li key={m.label} className="flex items-baseline gap-2">
                    <span className="font-display text-xl leading-none tracking-[-0.6px] text-foreground">{m.value}</span>
                    <span className="font-sans text-xs leading-[1.3] tracking-[-0.12px] text-text-muted-alt">{m.label}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-auto font-sans text-xs leading-[1.4] tracking-[-0.12px] text-text-muted-alt">{card.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ============ DpInsightToDecision ============ */
const capabilities = [
  { Icon: TrendingDown, label: 'Identify unprofitable contracts' },
  { Icon: DollarSign, label: 'Reduce operational costs' },
  { Icon: Users, label: 'Optimize staffing and production' },
  { Icon: Shield, label: 'Improve SLA performance' },
  { Icon: Zap, label: 'Make faster, data-driven decisions' },
]
export function DpInsightToDecision() {
  const sectionRef = useRef<HTMLElement | null>(null)
  useGsapContext(sectionRef, () => {
    const tl = gsap.timeline({
      defaults: { ease: 'power2.out', duration: 0.6 },
      scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', toggleActions: 'play none none none', once: true },
    })
    tl.fromTo('.dp-itd-heading > *', { y: 16, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, immediateRender: false })
      .fromTo('.dp-itd-item', { y: 16, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, immediateRender: false }, '-=0.2')
      .fromTo('.dp-itd-callout', { y: 16, opacity: 0 }, { y: 0, opacity: 1, immediateRender: false }, '-=0.2')
  })
  return (
    <section ref={sectionRef} className="relative bg-surface-tint py-16 lg:py-24">
      <div className="mx-auto w-full max-w-landing px-4 md:px-8">
        <SectionHeader
          eyebrow="From insight to decision"
          parts={[{ text: 'You don’t just see data — ', dim: true }, { text: 'you understand what to do' }]}
          headingLayout="inline"
          revealClass="dp-itd-heading"
          maxWidth="max-w-[760px]"
        />
        <div className="mx-auto mt-16 flex max-w-[760px] flex-col gap-3">
          {capabilities.map((cap) => (
            <div key={cap.label} className="dp-itd-item flex items-center gap-4 rounded-section border border-border-light bg-card px-6 py-4 shadow-card-inner transition-all duration-300 ease-smooth hover:-translate-y-0.5 hover:border-brand/30">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-card bg-brand-bg-light text-brand">
                <cap.Icon strokeWidth={1.5} className="size-5" />
              </span>
              <p className="font-sans text-base font-medium leading-[1.3] tracking-[-0.16px] text-foreground">{cap.label}</p>
            </div>
          ))}
        </div>
        <p className="dp-itd-callout mx-auto mt-12 max-w-[520px] text-center font-display text-2xl leading-[1.1] tracking-[-0.72px] text-foreground">
          You stop guessing — and start <span className="text-brand">operating on data</span>.
        </p>
      </div>
    </section>
  )
}

/* ============ DpCta ============ */
export function DpCta() {
  const sectionRef = useRef<HTMLElement | null>(null)
  useGsapContext(sectionRef, () => {
    const tl = gsap.timeline({
      defaults: { ease: 'power2.out', duration: 0.6 },
      scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', toggleActions: 'play none none none', once: true },
    })
    tl.fromTo('.dp-cta-heading > *', { y: 16, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, immediateRender: false })
      .fromTo('.dp-cta-button', { y: 16, opacity: 0, scale: 0.95 }, { y: 0, opacity: 1, scale: 1, immediateRender: false }, '-=0.3')
  })
  return (
    <section ref={sectionRef} className="relative bg-background py-20 lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-[1] h-[400px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 [background:radial-gradient(50%_50%_at_50%_50%,rgba(232,38,27,0.12)_0%,rgba(255,135,128,0.04)_60%,transparent_100%)]"
      ></div>
      <div className="mx-auto w-full max-w-landing px-4 md:px-8">
        <SectionHeader
          parts={[{ text: 'See your data ', dim: true }, { text: 'in action' }]}
          subtitle="We'll show you your current data flow, where you're losing money, and how dashboards give you full control."
          headingLayout="inline"
          revealClass="dp-cta-heading"
          maxWidth="max-w-[640px]"
        >
          <div className="dp-cta-button">
            <Button className="h-12 px-8 text-base font-medium">Book a Demo</Button>
          </div>
        </SectionHeader>
      </div>
    </section>
  )
}

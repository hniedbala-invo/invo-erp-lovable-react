import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { t } from '@/i18n'
import { cn } from '@/lib/utils'
import { DataAccordion } from '@/components/tabs-organisms'
import { useGsapContext } from '@/hooks/use-gsap'

interface DataTab {
  value: string
  label: string
  body: string
  image: string
  imageAlt: string
}

const TAB_META = [
  { value: 'operational-command', alt: 'INVO ERP — Operational Command dashboard' },
  { value: 'contract-costs', alt: 'INVO ERP — Contract & Costs Performance dashboard' },
  { value: 'production-planning', alt: 'INVO ERP — Production Planning & Execution dashboard' },
  { value: 'patient-meal-counts', alt: 'INVO ERP — Patient Meal Counts dashboard' },
  { value: 'logistics-traceability', alt: 'INVO ERP — Logistics & Traceability dashboard' },
  { value: 'procurement-coverage', alt: 'INVO ERP — Procurement Coverage dashboard' },
]

function BarsIcon({ id }: { id: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" className="size-8 shrink-0">
      <defs>
        <linearGradient id={id} x1="0" y1="32" x2="32" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0.28" stopColor="#e8261b" />
          <stop offset="1" stopColor="#ff8780" />
        </linearGradient>
      </defs>
      <rect x="6" y="8" width="5" height="13" rx="2" fill={`url(#${id})`} />
      <rect x="13" y="8" width="5" height="17" rx="2" fill={`url(#${id})`} />
      <rect x="20" y="8" width="5" height="9" rx="2" fill={`url(#${id})`} />
    </svg>
  )
}

export function OperationalDataSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const canvasImgRef = useRef<HTMLImageElement | null>(null)
  const [activeTab, setActiveTab] = useState('production-planning')

  const tabs: DataTab[] = TAB_META.map(({ value, alt }, i) => ({
    value,
    label: t(`operationalData.tabs[${i}].label`),
    body: t(`operationalData.tabs[${i}].body`),
    image: `/images/sections/operational/${value}.webp`,
    imageAlt: alt,
  }))

  const activeImage = tabs.find((tab) => tab.value === activeTab)

  // od-expand enter animation on canvas image swap
  useEffect(() => {
    const el = canvasImgRef.current
    if (!el) return
    if (typeof window === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    el.classList.add('od-expand-enter')
    const r = requestAnimationFrame(() => {
      el.classList.add('od-expand-enter-active')
    })
    const timer = setTimeout(() => {
      el.classList.remove('od-expand-enter', 'od-expand-enter-active')
    }, 750)
    return () => {
      cancelAnimationFrame(r)
      clearTimeout(timer)
    }
  }, [activeTab])

  useGsapContext(sectionRef, () => {
    const tl = gsap.timeline({
      defaults: { ease: 'power2.out', duration: 0.6 },
      scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', toggleActions: 'play none none none', once: true },
    })
    tl.fromTo('.od-item', { y: 12, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.05, immediateRender: false })
      .fromTo('.od-canvas', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, immediateRender: false }, '-=0.3')
  })

  return (
    <section ref={sectionRef} className="relative bg-background py-10 lg:py-16">
      <span aria-hidden="true" className="absolute inset-x-0 top-16 hidden h-px bg-border-medium lg:block"></span>
      <span aria-hidden="true" className="absolute inset-x-0 bottom-16 hidden h-px bg-border-medium lg:block"></span>

      <div className="mx-auto w-full max-w-landing px-2 lg:px-5">
        <div className="mx-auto flex max-w-section-wide flex-col gap-6 lg:flex-row lg:items-stretch lg:gap-6">
          {/* Mobile accordion */}
          <div className="od-item flex flex-col border-y border-border-medium lg:hidden lg:border-y-0">
            <div className="flex h-12 items-center border-b border-border-medium px-6">
              <p className="font-sans text-eyebrow uppercase text-brand">{t('operationalData.eyebrow')}</p>
            </div>

            <DataAccordion
              modelValue={activeTab}
              onChange={setActiveTab}
              items={tabs}
              variant="replacing"
              separatorBorder
              className="od-mobile-items"
              renderHeader={({ item }) => (
                <span className="flex h-13 items-center gap-3 px-6">
                  <span className="flex-1 font-sans font-medium text-body text-text-muted-alt group-hover:text-foreground transition-colors duration-500 ease-smooth">
                    {item.label}
                  </span>
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-6 shrink-0 text-text-muted-alt">
                    <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </span>
              )}
              renderExpanded={({ item, isActive }) => (
                <span className="flex flex-col gap-1 bg-surface-tint-2 p-1">
                  <span className="relative block aspect-[366/240] w-full overflow-clip rounded-card bg-card">
                    {isActive && (
                      <img src={item.image} alt={item.imageAlt} className="absolute inset-0 size-full object-cover transition-opacity duration-700 ease-smooth opacity-100" loading="lazy" decoding="async" />
                    )}
                  </span>
                  <span className="block w-full rounded-card bg-card p-6 drop-shadow-card-lift">
                    <span className="flex items-center gap-2">
                      <BarsIcon id={`od-mob-bars-${item.value}`} />
                      <span className="font-sans font-medium text-body text-brand">{item.label}</span>
                    </span>
                    <span className="mt-4 block font-sans text-body text-foreground">{item.body}</span>
                  </span>
                </span>
              )}
            />
          </div>

          {/* Desktop aside */}
          <aside className="hidden w-full shrink-0 flex-col lg:flex lg:w-[323px] lg:border-x lg:border-border-medium">
            <div className="od-item flex h-12 items-center border-b border-border-medium px-6">
              <p className="font-sans text-eyebrow uppercase text-brand">{t('operationalData.eyebrow')}</p>
            </div>

            {tabs.map((tab) => {
              const active = tab.value === activeTab
              return (
                <button
                  key={tab.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveTab(tab.value)}
                  className={cn(
                    'od-tab od-item group relative flex flex-1 flex-col items-stretch border-b border-border-medium text-left transition-[background-color,box-shadow,border-radius] duration-500 ease-smooth cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
                    active ? 'bg-card is-active' : 'bg-transparent hover:bg-surface-tint',
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn('absolute left-6 top-0 h-0.5 w-[275px] rounded-b-sm bg-brand transition-opacity duration-500 ease-smooth', active ? 'opacity-100' : 'opacity-0')}
                  ></span>
                  <span className={cn('flex items-center gap-0.5 px-6 transition-[padding,color] duration-500 ease-smooth', active ? 'pt-10 pb-3' : 'h-13')}>
                    {active && <BarsIcon id={`od-bars-${tab.value}`} />}
                    <span className={cn('font-sans font-medium text-body transition-colors duration-500 ease-smooth', active ? 'text-brand' : 'text-text-muted-alt group-hover:text-foreground')}>
                      {tab.label}
                    </span>
                  </span>
                  <span className={cn('od-body grid px-6 transition-[grid-template-rows,padding-bottom] duration-500 ease-smooth', active ? 'grid-rows-[1fr] pb-10' : 'grid-rows-[0fr] pb-0')}>
                    <span className={cn('overflow-hidden transition-opacity duration-500 ease-smooth', active ? 'opacity-100' : 'opacity-0')}>
                      <span className="block font-sans text-body text-foreground">{tab.body}</span>
                    </span>
                  </span>
                </button>
              )
            })}
          </aside>

          {/* Canvas */}
          <div className="od-canvas relative hidden w-full overflow-clip rounded-card border border-border-soft bg-card lg:block lg:aspect-auto lg:min-h-[400px] lg:w-[757px] lg:self-stretch">
            <img
              key={activeTab}
              ref={canvasImgRef}
              src={activeImage?.image}
              alt={activeImage?.imageAlt ?? ''}
              className="absolute inset-0 size-full object-contain will-change-transform lg:object-fill"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

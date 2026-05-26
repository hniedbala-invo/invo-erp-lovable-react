import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { t } from '@/i18n'
import { cn } from '@/lib/utils'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { DataAccordion } from '@/components/tabs-organisms'
import { useGsapContext, useSlideIndicator } from '@/hooks/use-gsap'

interface ModuleData {
  value: string
  label: string
  title: string
  body: string
  featuresEyebrow: string
  features: { label: string; active?: boolean }[]
  mockup: string
  mockupAlt: string
}

const mockupAltMap: Record<string, string> = {
  crm: 'INVO ERP — CRM Catering dashboard',
  tender: 'INVO ERP — Tender System dashboard',
  catering: 'INVO ERP — Catering Meal Plan dashboard',
  facility: 'INVO ERP — Facility Management dashboard',
  transport: 'INVO ERP — Medical Transport dashboard',
  mes: 'INVO ERP — MES dashboard',
  procurement: 'INVO ERP — Procurement System dashboard',
}

const MODULES_META = [
  { value: 'crm', featureCount: 6 },
  { value: 'tender', featureCount: 4 },
  { value: 'catering', featureCount: 4 },
  { value: 'facility', featureCount: 4 },
  { value: 'transport', featureCount: 4 },
  { value: 'mes', featureCount: 4 },
  { value: 'procurement', featureCount: 4 },
]

const modules: ModuleData[] = MODULES_META.map(({ value, featureCount }, i) => ({
  value,
  label: t(`platform.modules[${i}].label`),
  title: t(`platform.modules[${i}].title`),
  body: t(`platform.modules[${i}].body`),
  featuresEyebrow: t(`platform.modules[${i}].featuresEyebrow`),
  features: Array.from({ length: featureCount }, (_, fi) => ({
    label: t(`platform.modules[${i}].features[${fi}]`),
    active: fi === 0,
  })),
  mockup: `/images/sections/platform-modules/${value}.webp`,
  mockupAlt: mockupAltMap[value] ?? '',
}))

export function PlatformModulesSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const tabsWrapperRef = useRef<HTMLDivElement | null>(null)
  const [activeValue, setActiveValue] = useState('crm')

  const pillStyle = useSlideIndicator(tabsWrapperRef, activeValue)
  const underlineStyle = (() => {
    const left = Number.parseFloat(pillStyle.left)
    const width = Number.parseFloat(pillStyle.width)
    return { left: `${left + width / 2 - 32}px`, opacity: pillStyle.opacity }
  })()

  useEffect(() => {
    const wrapper = tabsWrapperRef.current
    if (!wrapper) return
    if (getComputedStyle(wrapper).overflowX !== 'auto') return
    const active = wrapper.querySelector('[data-state="active"]') as HTMLElement | null
    if (!active) return
    const wrapperRect = wrapper.getBoundingClientRect()
    const activeRect = active.getBoundingClientRect()
    const offset = activeRect.left - wrapperRect.left - (wrapperRect.width - activeRect.width) / 2
    wrapper.scrollTo({ left: wrapper.scrollLeft + offset, behavior: 'smooth' })
  }, [activeValue])

  useGsapContext(sectionRef, () => {
    gsap.fromTo(
      '.platform-reveal',
      { y: 24, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.7, ease: 'power2.out', stagger: 0.1, immediateRender: false,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', toggleActions: 'play none none none', once: true },
      },
    )
  })

  return (
    <section ref={sectionRef} className="relative bg-background py-12 lg:py-16">
      <div className="mx-auto w-full max-w-landing px-5">
        {/* Mobile accordion */}
        <DataAccordion
          modelValue={activeValue}
          onChange={setActiveValue}
          items={modules}
          variant="classic"
          itemClass={({ isActive }) =>
            isActive
              ? 'gap-1 p-1 bg-surface-tint-2 border border-border-light rounded-card'
              : 'p-3 px-4 gap-3 items-center justify-between bg-surface-tint-2 border border-border-light rounded-card'
          }
          className="platform-reveal mx-auto w-full gap-1 rounded-card border border-border-light bg-surface-tint-2 p-1 lg:hidden"
          renderHeader={({ item: m, isActive }) => (
            <span className={cn('flex w-full items-center justify-between gap-3', isActive && 'p-3 rounded-card bg-card drop-shadow-card-lift')}>
              <span className="flex items-center gap-1 px-1">
                <img src={`/images/icons/module/${m.value}-${isActive ? 'active' : 'inactive'}.svg`} alt="" aria-hidden="true" className="size-8 shrink-0" />
                <span className={cn('font-sans font-medium text-body', isActive ? 'text-brand' : 'text-text-muted-alt')}>{m.label}</span>
              </span>
              <span className={cn('inline-flex size-10 shrink-0 items-center justify-center rounded-card border border-border-light', isActive ? 'bg-card' : 'bg-transparent')}>
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={cn('size-6 text-brand transition-transform duration-500 ease-smooth', isActive && 'rotate-45')}>
                  <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </span>
            </span>
          )}
          renderExpanded={({ item: m, isActive }) => (
            <div className="mt-1 flex flex-col overflow-hidden rounded-card border border-border-light bg-card">
              <div className="flex flex-col gap-6 px-5 pt-5">
                <div className="flex flex-col gap-4">
                  <h3 className="font-display text-display-3xs text-foreground">{m.title}</h3>
                  <p className="font-sans text-body-sm text-text-muted-alt">{m.body}</p>
                </div>
                <div className="flex flex-col gap-3">
                  <p className="font-sans text-eyebrow uppercase text-text-muted-alt">{m.featuresEyebrow}</p>
                  <ul className="flex flex-col rounded-card border border-border-light bg-surface-tint-2 p-1">
                    {m.features.map((feat, i) => (
                      <li key={i} className={cn('flex items-center rounded-xl p-3', feat.active && 'bg-card border border-border-soft drop-shadow-card-lift')}>
                        <span className={cn('font-sans font-medium text-body-sm', feat.active ? 'text-brand' : 'text-text-muted-alt')}>{feat.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              {isActive && (
                <div className="relative mt-5 w-full overflow-hidden">
                  <div aria-hidden="true" className="pointer-events-none absolute -bottom-16 -left-16 size-64 rounded-full [background:radial-gradient(closest-side,rgba(232,38,27,1),rgba(255,135,128,1)_100%,transparent_80%)] blur-2xl"></div>
                  <img src={m.mockup} alt={m.mockupAlt} className="relative z-10 block w-full min-w-[540px] translate-y-8 max-w-none pl-5" loading="lazy" decoding="async" />
                </div>
              )}
            </div>
          )}
        />

        {/* Desktop tabs */}
        <Tabs value={activeValue} onValueChange={setActiveValue} className="platform-reveal mx-auto hidden w-full overflow-hidden rounded-section border border-border-soft bg-surface-tint-2 pb-1.5 lg:block">
          <div ref={tabsWrapperRef} className="relative overflow-x-auto sm:overflow-x-visible scrollbar-none">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1 bottom-1 z-0 rounded-card border border-border-soft bg-card drop-shadow-card-lift transition-[left,width,opacity] duration-500 ease-smooth will-change-[left,width] hidden sm:block"
              style={pillStyle}
            ></span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-px z-20 h-0.5 w-16 rounded-t-sm bg-brand transition-[left,opacity] duration-500 ease-smooth will-change-[left] hidden sm:block"
              style={underlineStyle}
            ></span>

            <TabsList className="relative z-10 flex h-auto justify-start sm:justify-center items-center gap-1.5 sm:gap-1 bg-transparent p-2 sm:p-1 sm:w-full">
              {modules.map((m) => (
                <TabsTrigger
                  key={m.value}
                  value={m.value}
                  className="relative shrink-0 sm:flex-1 flex items-center gap-2 sm:flex-col sm:gap-0.5 sm:items-center sm:justify-center rounded-full sm:rounded-card border border-border-light sm:border-transparent bg-card sm:bg-transparent px-3.5 py-2 sm:px-2 sm:py-3 sm:h-22 text-text-muted-alt transition-[background-color,color,border-color,box-shadow] duration-500 ease-smooth data-[state=active]:text-brand data-[state=active]:border-brand/40 data-[state=active]:bg-brand-bg-light data-[state=active]:drop-shadow-chip-active sm:data-[state=active]:bg-transparent sm:data-[state=active]:border-transparent sm:data-[state=active]:drop-shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 cursor-pointer"
                >
                  {m.value === activeValue ? (
                    <img src={`/images/icons/module/${m.value}-active.svg`} alt="" aria-hidden="true" className="size-5 sm:size-8 shrink-0" />
                  ) : (
                    <img src={`/images/icons/module/${m.value}-inactive.svg`} alt="" aria-hidden="true" className="hidden sm:block size-8 shrink-0" />
                  )}
                  <span className="font-sans font-medium text-sm sm:text-base leading-none sm:leading-[1.3] tracking-[-0.16px] text-center whitespace-nowrap">{m.label}</span>
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {modules.map((m) => (
            <TabsContent key={m.value} value={m.value} className="mt-0 mx-1">
              <div className="relative flex flex-col overflow-clip rounded-card border border-border-soft bg-card lg:h-[577px] lg:flex-row sm:items-end">
                <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 size-[440px] rounded-full [background:radial-gradient(closest-side,rgba(232,38,27,1),rgba(255,135,128,1)_100%,transparent_80%)] blur-2xl"></div>

                <div className="relative z-10 flex w-full flex-col justify-between gap-6 p-6 lg:w-96 lg:shrink-0 lg:gap-0 lg:p-10 lg:pt-14">
                  <div className="flex flex-col gap-4">
                    <div className="flex size-14 items-center justify-center overflow-hidden rounded-card border border-border-light bg-card drop-shadow-card-lift lg:hidden">
                      <img src={`/images/icons/module/${m.value}-active.svg`} alt="" aria-hidden="true" className="size-9" />
                    </div>
                    <h3 className="font-display text-display-3xs sm:text-display-2xs text-foreground">{m.title}</h3>
                    <p className="font-sans text-body-sm text-text-muted-alt">{m.body}</p>
                  </div>
                  <div className="flex flex-col gap-3">
                    <p className="font-sans text-eyebrow uppercase text-text-muted-alt">{m.featuresEyebrow}</p>
                    <ul className="flex flex-col rounded-xl border border-border-soft bg-surface-tint-2 p-1">
                      {m.features.map((feat, i) => (
                        <li key={i} className={cn('flex items-center rounded-xl p-3', feat.active && 'bg-card border border-border-soft drop-shadow-card-lift mx-0')}>
                          <span className={cn('font-sans font-medium text-body-sm', feat.active ? 'text-brand' : 'text-text-muted-alt')}>{feat.label}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="relative z-10 hidden flex-1 items-start justify-start pt-10 lg:flex">
                  <img src={m.mockup} alt={m.mockupAlt} className="block h-auto w-full max-w-[936px]" loading="lazy" decoding="async" />
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}

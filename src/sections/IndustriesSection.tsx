import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { t } from '@/i18n'
import { SectionHeader, BenefitCard } from '@/components/molecules'
import { SolutionCurves } from '@/components/atoms'
import { IndustryTabsCompact } from '@/components/tabs-organisms'
import { useGsapContext } from '@/hooks/use-gsap'

type IndustryKey = 'catering' | 'facility' | 'transport'

const barGradient = 'var(--gradient-bars)'

const industryNumbers: Record<IndustryKey, { rowsPct: number[]; chartTodayValue: number; chartBars: number[] }> = {
  catering: { rowsPct: [58, 18, 12], chartTodayValue: 12_450, chartBars: [68, 42, 94, 52, 68, 94] },
  facility: { rowsPct: [62, 24, 14], chartTodayValue: 1_840, chartBars: [54, 88, 72, 94, 66, 82] },
  transport: { rowsPct: [48, 34, 18], chartTodayValue: 326, chartBars: [72, 58, 88, 64, 92, 78] },
}

function buildContent(key: IndustryKey) {
  const base = `industries.content.${key}`
  const nums = industryNumbers[key]
  return {
    pillLabel: t(`${base}.pillLabel`),
    breakdown: {
      widgetTitle: t(`${base}.breakdown.widgetTitle`),
      rows: nums.rowsPct.map((pct, i) => ({
        label: t(`${base}.breakdown.rows[${i}].label`),
        value: t(`${base}.breakdown.rows[${i}].value`),
        pct,
      })),
    },
    crm: {
      badgeLabel: t(`${base}.crm.badgeLabel`),
      tiles: Array.from({ length: 3 }, (_, i) => t(`${base}.crm.tiles[${i}]`)),
      tileIconKey: key,
    },
    chart: {
      widgetTitle: t(`${base}.chart.widgetTitle`),
      delta: t(`${base}.chart.delta`),
      todayValue: nums.chartTodayValue,
      bars: nums.chartBars,
    },
    benefits: Array.from({ length: 3 }, (_, i) => ({
      title: t(`${base}.benefits[${i}].title`),
      body: t(`${base}.benefits[${i}].body`),
    })),
  }
}

export function IndustriesSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const mealsValueRef = useRef<HTMLParagraphElement | null>(null)
  const valueObj = useRef({ current: 0 })
  const firstRun = useRef(true)

  const [activeIndustry, setActiveIndustry] = useState<IndustryKey>('catering')
  const [displayedIndustry, setDisplayedIndustry] = useState<IndustryKey>('catering')
  const current = buildContent(displayedIndustry)

  useGsapContext(sectionRef, () => {
    gsap.set('.diet-bar', { width: 0 })
    gsap.set('.meals-bar', { height: 0 })
    if (mealsValueRef.current) mealsValueRef.current.textContent = '0'

    const tl = gsap.timeline({
      defaults: { ease: 'power2.out', duration: 0.6 },
      scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', toggleActions: 'play none none none', once: true },
    })
    tl.fromTo('.industries-heading > *', { y: 16, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, immediateRender: false })
    tl.addLabel('feat')
    tl.fromTo('.industries-feature', { y: 24, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, immediateRender: false }, 'feat')
    tl.to('.diet-bar', {
      width: (_i: number, el: Element) => `${(el as HTMLElement).dataset.targetPct ?? 0}%`,
      duration: 1.2, ease: 'power2.out', stagger: 0.15,
    }, 'feat+=0.1')
    tl.to('.meals-bar', {
      height: (_i: number, el: Element) => `${(el as HTMLElement).dataset.targetHeight ?? 0}px`,
      duration: 1.0, ease: 'power2.out', stagger: 0.08,
    }, 'feat+=0.2')
    tl.to(valueObj.current, {
      current: industryNumbers.catering.chartTodayValue,
      duration: 1.4, ease: 'power2.out',
      onUpdate: () => {
        if (mealsValueRef.current) mealsValueRef.current.textContent = Math.floor(valueObj.current.current).toLocaleString('en-US')
      },
    }, 'feat+=0.2')
    tl.fromTo('.industries-benefit', { y: 16, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, immediateRender: false }, 'feat+=0.3')
    tl.fromTo('.industries-transition', { y: 12, opacity: 0 }, { y: 0, opacity: 1, immediateRender: false }, 'feat+=0.7')
  })

  // Industry switch animation
  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false
      return
    }
    if (typeof window === 'undefined') {
      setDisplayedIndustry(activeIndustry)
      return
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayedIndustry(activeIndustry)
      return
    }

    let cancelled = false
    gsap.killTweensOf(['.diet-bar', '.meals-bar', '.industries-benefit', '.industries-feature', valueObj.current])

    Promise.all([
      gsap.to('.industries-feature', { y: 12, opacity: 0, duration: 0.25, ease: 'power2.in', stagger: 0.03 }).then(),
      gsap.to('.industries-benefit', { y: 12, opacity: 0, duration: 0.25, ease: 'power2.in', stagger: 0.03 }).then(),
    ]).then(() => {
      if (cancelled) return
      setDisplayedIndustry(activeIndustry)
    })

    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndustry])

  // After displayedIndustry changes (post fade-out), animate the new content in
  useEffect(() => {
    if (firstRun.current) return
    if (typeof window === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    gsap.set('.diet-bar', { width: 0 })
    gsap.set('.meals-bar', { height: 0 })
    valueObj.current.current = 0
    if (mealsValueRef.current) mealsValueRef.current.textContent = '0'

    const phaseIn = gsap.timeline()
    phaseIn.fromTo('.industries-feature', { y: -16, opacity: 0, scale: 0.97 }, { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: 'power2.out', stagger: 0.1 })
    phaseIn.fromTo('.industries-benefit', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out', stagger: 0.12 }, '-=0.4')

    gsap.to('.diet-bar', {
      width: (_i: number, el: Element) => `${(el as HTMLElement).dataset.targetPct ?? 0}%`,
      duration: 1.0, ease: 'power2.out', stagger: 0.1,
    })
    gsap.to('.meals-bar', {
      height: (_i: number, el: Element) => `${(el as HTMLElement).dataset.targetHeight ?? 0}px`,
      duration: 0.9, ease: 'power2.out', stagger: 0.07,
    })
    gsap.to(valueObj.current, {
      current: industryNumbers[displayedIndustry].chartTodayValue,
      duration: 1.2, ease: 'power2.out',
      onUpdate: () => {
        if (mealsValueRef.current) mealsValueRef.current.textContent = Math.floor(valueObj.current.current).toLocaleString('en-US')
      },
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [displayedIndustry])

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-background pt-12 lg:pt-16">
      <div className="relative mx-auto w-full max-w-landing px-4">
        <div className="mx-auto w-full max-w-content-narrow">
          <SectionHeader
            eyebrow={t('industries.eyebrow')}
            subtitle={t('industries.subtitle')}
            maxWidth="max-w-industries-heading"
            gap={8}
            revealClass="industries-heading"
            heading={
              <span className="inline-flex flex-wrap items-center justify-center gap-3">
                <span>{t('industries.headingLead')}</span>
                <span className="red-pill">{current.pillLabel}</span>
              </span>
            }
          >
            <IndustryTabsCompact value={activeIndustry} onValueChange={(v) => setActiveIndustry(v as IndustryKey)} />
          </SectionHeader>

          <div className="mt-10 flex flex-col gap-6 lg:mt-16">
            <div className="grid grid-cols-2 gap-3 lg:flex lg:flex-row lg:items-end lg:gap-6">
              {/* Diet breakdown */}
              <article className="industries-feature hidden min-w-0 lg:flex lg:h-46 flex-col justify-between overflow-hidden rounded-section border border-border-light bg-card p-5 shadow-card-inner lg:flex-1">
                <p className="font-sans text-body font-medium text-foreground">{current.breakdown.widgetTitle}</p>
                <div className="flex w-full flex-col gap-2">
                  {current.breakdown.rows.map((row) => (
                    <div key={row.label} className="flex w-full flex-col gap-1">
                      <div className="flex w-full items-center justify-between whitespace-nowrap">
                        <p className="text-kpi-delta font-medium text-text-muted" style={{ fontFamily: 'var(--font-mockup), sans-serif' }}>
                          {row.label}
                        </p>
                        <p className="font-sans text-body font-medium text-foreground">{row.value}</p>
                      </div>
                      <div className="flex h-1.5 w-full overflow-hidden rounded-md bg-surface-tint-2">
                        <div className="diet-bar h-full rounded-md" data-target-pct={row.pct} style={{ width: `${row.pct}%`, backgroundImage: barGradient }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </article>

              {/* CRM tiles */}
              <div className="industries-feature w-full lg:w-46 lg:shrink-0">
                <div className="relative flex w-full h-full lg:w-46 flex-col items-center justify-end drop-shadow-card-lift lg:h-auto lg:justify-start">
                  <span className="absolute -top-5 left-9 z-10 flex items-center justify-center gap-1 rounded-tl-lg rounded-tr-lg bg-primary px-1.5 py-1">
                    <img src="/images/icons/industry/catering-badge.svg" alt="" aria-hidden="true" className="h-2.5 w-4.5" />
                    <p className="font-display text-body-2xs tracking-[-0.36px] text-white">{current.crm.badgeLabel}</p>
                  </span>
                  <div className="flex w-full flex-wrap content-start items-start gap-0.5 rounded-3xl border border-brand bg-surface-tint-2 p-1">
                    <div
                      className="flex aspect-square shrink-0 items-center justify-center overflow-hidden rounded-section"
                      style={{ width: 'calc(50% - 1px)', backgroundImage: 'var(--gradient-brand)' }}
                    >
                      <img src={`/images/icons/industry/${current.crm.tileIconKey}-tile.svg`} alt="" aria-hidden="true" className="size-12" />
                    </div>
                    {current.crm.tiles.map((tile) => (
                      <div
                        key={tile}
                        className="flex aspect-square shrink-0 items-center justify-center overflow-hidden rounded-section border border-border-light bg-card px-2 py-3"
                        style={{ width: 'calc(50% - 1px)' }}
                      >
                        <p className="text-center font-display text-body-2xs tracking-[-0.36px] text-foreground">{tile}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Meals chart */}
              <article className="industries-feature flex min-w-0 flex-col justify-between overflow-hidden rounded-section border border-border-light bg-card p-5 shadow-card-inner w-full h-full lg:h-46 lg:flex-1">
                <p className="font-sans text-body font-medium text-foreground">{current.chart.widgetTitle}</p>
                <div className="flex w-full flex-col gap-3 lg:flex-row lg:items-end lg:justify-center lg:gap-8">
                  <div className="flex shrink-0 flex-col gap-2 whitespace-nowrap lg:gap-3">
                    <div className="flex flex-col gap-1 leading-none">
                      <p ref={mealsValueRef} className="text-display-3xs lg:text-kpi-lg font-medium text-foreground" style={{ fontFamily: 'var(--font-mockup), sans-serif' }}>
                        {current.chart.todayValue.toLocaleString('en-US')}
                      </p>
                      <div className="flex items-start gap-1 text-kpi-delta">
                        <span className="font-sans font-medium text-success">{current.chart.delta}</span>
                        <span className="font-medium text-text-muted" style={{ fontFamily: 'var(--font-mockup), sans-serif' }}>
                          {t('common.vsYesterday')}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex w-full items-end gap-1 max-h-12 origin-bottom scale-y-50 overflow-hidden lg:max-h-none lg:scale-y-100 lg:overflow-visible lg:w-auto lg:gap-1.5">
                    {current.chart.bars.map((h, i) => (
                      <div
                        key={i}
                        className="meals-bar flex-1 rounded-md lg:w-8 lg:flex-initial"
                        data-target-height={h}
                        style={{ height: `${h}px`, backgroundImage: barGradient }}
                      ></div>
                    ))}
                  </div>
                </div>
              </article>
            </div>

            <div className="flex flex-col gap-6 lg:flex-row lg:items-center">
              {current.benefits.map((b) => (
                <BenefitCard key={b.title} className="industries-benefit min-w-0 lg:flex-1" title={b.title} body={b.body} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <SolutionCurves flipped className="relative left-1/2 -mt-px block w-screen -translate-x-1/2 max-w-page-frame lg:mt-0" />

      <div className="mx-auto w-full max-w-landing px-5">
        <p className="industries-transition text-balance text-center font-display text-display-sm md:text-display-sm lg:text-display-sm">
          <span className="block text-foreground">{t('industries.transitionLead')}</span>
          <span className="block text-foreground/40">{t('industries.transitionEmphasis')}</span>
        </p>
      </div>
    </section>
  )
}

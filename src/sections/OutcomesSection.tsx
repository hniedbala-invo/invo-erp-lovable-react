import { useRef } from 'react'
import { gsap } from 'gsap'
import { t } from '@/i18n'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useGsapContext } from '@/hooks/use-gsap'

const outcomeCardClass =
  'outcomes-card group flex w-full min-w-0 cursor-default flex-col items-stretch justify-between gap-4 p-4 transition-all duration-500 ease-smooth hover:border-brand/30 hover:drop-shadow-card-hover-bloom min-h-outcome-card lg:h-50 lg:min-h-0 lg:flex-1 lg:gap-0 lg:p-6 lg:hover:-translate-y-2 lg:hover:drop-shadow-card-hover-bloom-strong'

const redGradient = 'var(--gradient-bars-tilted)'
const grayGradient = 'var(--gradient-gray-soft)'

const predictBars = [
  { h: 22, color: grayGradient },
  { h: 31, color: grayGradient },
  { h: 26, color: redGradient },
  { h: 19, color: redGradient },
]
const optimizeBars = [
  { h: 9, top: 25, isRed: false },
  { h: 22, top: 18, isRed: false },
  { h: 30, top: 14, isRed: false },
  { h: 36, top: 11, isRed: true },
]

export function OutcomesSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const cardTitles = Array.from({ length: 5 }, (_, i) => t(`outcomes.cards[${i}]`))

  useGsapContext(sectionRef, () => {
    const tl = gsap.timeline({
      defaults: { ease: 'power2.out', duration: 0.6 },
      scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', toggleActions: 'play none none none', once: true },
    })
    tl.fromTo('.outcomes-title', { y: 16, opacity: 0 }, { y: 0, opacity: 1, immediateRender: false })
      .fromTo('.outcomes-card', { y: 24, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, immediateRender: false }, '-=0.3')
      .fromTo('.outcomes-transition', { y: 12, opacity: 0 }, { y: 0, opacity: 1, immediateRender: false }, '-=0.2')
  })

  return (
    <section ref={sectionRef} className="relative bg-background py-10 lg:py-16">
      <div className="mx-auto w-full max-w-landing px-5 md:px-8 lg:px-15">
        <div className="mx-auto flex max-w-content flex-col items-center gap-8">
          <h2 className="outcomes-title text-balance text-center font-display text-display-3xs text-foreground">{t('outcomes.title')}</h2>

          <div className="grid w-full grid-cols-2 gap-3 lg:flex lg:flex-row lg:items-start lg:gap-3">
            <Card className={outcomeCardClass}>
              <img src="/images/icons/outcome/contracts-profitable.svg" alt="" aria-hidden="true" className="size-14 shrink-0" />
              <p className="font-display text-display-5xs text-foreground lg:mt-4 lg:text-display-4xs">{cardTitles[0]}</p>
            </Card>

            <Card className={outcomeCardClass}>
              <img src="/images/icons/outcome/performance.svg" alt="" aria-hidden="true" className="size-14 shrink-0" />
              <p className="font-display text-display-5xs text-foreground lg:mt-4 lg:text-display-4xs">{cardTitles[1]}</p>
            </Card>

            <Card className={outcomeCardClass}>
              <div className="flex size-14 shrink-0 items-end justify-start gap-[3px] overflow-clip lg:justify-center">
                {predictBars.map((bar, i) => (
                  <span key={i} className="w-[9px] rounded" style={{ height: `${bar.h}px`, backgroundImage: bar.color }}></span>
                ))}
              </div>
              <p className="font-display text-display-5xs text-foreground lg:mt-4 lg:text-display-4xs">{cardTitles[2]}</p>
            </Card>

            <Card className={outcomeCardClass}>
              <img src="/images/icons/outcome/cost-leaks.svg" alt="" aria-hidden="true" className="size-14 shrink-0" />
              <p className="font-display text-display-5xs text-foreground lg:mt-4 lg:text-display-4xs">{cardTitles[3]}</p>
            </Card>

            <Card className={outcomeCardClass}>
              <div className="relative size-14 shrink-0 overflow-clip">
                {optimizeBars.map((bar, i) => (
                  <span
                    key={i}
                    className={`absolute w-[9px] rounded-full ${bar.isRed ? '' : 'border-2 border-white'}`}
                    style={{
                      height: `${bar.h}px`,
                      top: `${bar.top}px`,
                      left: `${7.6 + i * 11}px`,
                      backgroundImage: bar.isRed ? redGradient : grayGradient,
                    }}
                  ></span>
                ))}
              </div>
              <p className="font-display text-display-5xs text-foreground lg:mt-4 lg:text-display-4xs">{cardTitles[4]}</p>
            </Card>
          </div>

          <p className="outcomes-transition flex flex-wrap items-center justify-center gap-2 text-balance text-center font-display text-display-3xs text-foreground">
            <span>{t('outcomes.transitionLead')}</span>
            <Badge variant="brand">{t('outcomes.transitionEmphasis')}</Badge>
          </p>
        </div>
      </div>
    </section>
  )
}

/* ============ FinancialImpactSection ============ */
const valueGradient = 'var(--gradient-value-steep)'
const savingsGradient = 'var(--gradient-savings)'

export function FinancialImpactSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const metrics = Array.from({ length: 6 }, (_, i) => ({
    value: t(`impact.metrics[${i}].value`),
    label: t(`impact.metrics[${i}].label`),
  }))

  useGsapContext(sectionRef, () => {
    const tl = gsap.timeline({
      defaults: { ease: 'power2.out', duration: 0.6 },
      scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', toggleActions: 'play none none none', once: true },
    })
    tl.fromTo('.impact-heading > *', { y: 16, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, immediateRender: false })
      .fromTo('.impact-metric', { y: 24, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, immediateRender: false }, '-=0.3')
      .fromTo('.impact-callout', { y: 24, opacity: 0 }, { y: 0, opacity: 1, immediateRender: false }, '-=0.2')
  })

  return (
    <section ref={sectionRef} className="relative bg-background py-12 lg:py-16">
      <div className="mx-auto w-full max-w-landing px-5">
        <div className="relative mx-auto w-full flex flex-col gap-6 lg:flex-row lg:items-end lg:gap-8 lg:overflow-hidden lg:rounded-section lg:border lg:border-border-soft lg:bg-card lg:p-12">
          <div className="flex flex-1 flex-col gap-8 w-full lg:max-w-7xl">
            <header className="impact-heading flex max-w-heading-sm flex-col gap-6 lg:gap-5">
              <p className="relative font-sans text-eyebrow uppercase text-brand">
                <span aria-hidden="true" className="absolute -left-3.25 top-1/2 h-6 w-0.5 -translate-y-1/2 rounded-xs bg-brand lg:hidden"></span>
                {t('impact.eyebrow')}
              </p>
              <h2 className="font-display text-balance text-display-2sm lg:text-display-sm">
                <span className="text-foreground/40">{t('impact.headingDim')} </span>
                <span className="text-foreground">{t('impact.headingEmphasis')}</span>
              </h2>
            </header>

            <div className="grid grid-cols-2 gap-2 lg:grid-cols-3">
              {metrics.map((m) => (
                <Card key={m.label} className="impact-metric flex h-35 flex-col justify-between p-5 border-border-light lg:h-44 lg:p-6">
                  <p
                    className="font-display text-display-2xs lg:text-display-xs whitespace-nowrap"
                    style={{ background: valueGradient, WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent', color: 'transparent' }}
                  >
                    {m.value}
                  </p>
                  <p className="font-display text-body-sm sm:text-display-5xs text-foreground leading-tight">{m.label}</p>
                </Card>
              ))}
            </div>
          </div>

          <aside className="impact-callout impact-aside flex shrink-0 flex-col justify-between overflow-hidden rounded-card border border-border-light p-5 lg:p-8 h-90 w-full lg:w-[503px]">
            <p className="font-sans text-body font-medium text-white">{t('impact.calloutLead')}</p>
            <p
              className="font-display text-display-xs"
              style={{ background: savingsGradient, WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent', color: 'transparent' }}
            >
              <span className="block">{t('impact.calloutValue')}</span>
              <span className="block">{t('impact.calloutLabel')}</span>
            </p>
          </aside>
        </div>
      </div>
    </section>
  )
}

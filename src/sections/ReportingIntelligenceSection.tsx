import { useRef } from 'react'
import { gsap } from 'gsap'
import { t } from '@/i18n'

const pillGradient = 'var(--gradient-pill)'
const dotGradient = 'var(--gradient-brand-soft)'

const STEP_META = [
  { num: '01', slug: 'capture' },
  { num: '02', slug: 'structure' },
  { num: '03', slug: 'analyze' },
  { num: '04', slug: 'act' },
]

const redDots = [
  { x: 109, y: 314 }, { x: 172, y: 253 }, { x: 234, y: 399 }, { x: 321, y: 368 },
  { x: 535, y: 408 }, { x: 712, y: 434 }, { x: 851, y: 434 },
]
const grayDots = [
  { x: 41, y: 253 }, { x: 89, y: 474 }, { x: 97, y: 399 }, { x: 258, y: 253 }, { x: 258, y: 314 },
  { x: 363, y: 473 }, { x: 384, y: 348 }, { x: 411, y: 434 }, { x: 662, y: 473 }, { x: 674, y: 394 }, { x: 761, y: 394 },
]

import { useGsapContext } from '@/hooks/use-gsap'

export function ReportingIntelligenceSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const steps = STEP_META.map(({ num, slug }, i) => ({
    num,
    slug,
    label: t(`reporting.steps[${i}].label`),
    body: t(`reporting.steps[${i}].body`),
  }))

  useGsapContext(sectionRef, () => {
    const tl = gsap.timeline({
      defaults: { ease: 'power2.out', duration: 0.6 },
      scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', toggleActions: 'play none none none', once: true },
    })
    tl.fromTo('.ri-header > *', { y: 16, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, immediateRender: false })
      .fromTo('.ri-flow', { opacity: 0 }, { opacity: 1, duration: 1, immediateRender: false }, '-=0.3')
      .fromTo('.ri-red-dot', { scale: 0 }, { scale: 1, duration: 0.5, ease: 'back.out(2.5)', stagger: { each: 0.04, from: 'start' }, immediateRender: false }, '-=0.7')
      .fromTo('.ri-step', { y: 20, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.12, immediateRender: false }, '-=0.5')

    const sectionScrollTrigger = {
      trigger: sectionRef.current,
      start: 'top bottom',
      end: 'bottom top',
      toggleActions: 'play pause resume pause' as const,
    }
    gsap.to('.ri-red-dot', {
      scale: 1.35, opacity: 0.7, duration: 1.4, ease: 'sine.inOut', yoyo: true, repeat: -1,
      stagger: { each: 0.18, from: 'random' }, scrollTrigger: sectionScrollTrigger,
    })
    gsap.to('.ri-floating', {
      y: -6, duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: 0.6, scrollTrigger: sectionScrollTrigger,
    })
  })

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-background">
      {/* Desktop diagram */}
      <div className="relative mx-auto hidden h-[759px] w-full max-w-[1440px] lg:block">
        <header className="ri-header absolute left-1/2 top-[99px] flex w-[470px] -translate-x-1/2 flex-col items-center gap-6 text-center">
          <p className="font-sans text-eyebrow uppercase text-brand">{t('reporting.eyebrow')}</p>
          <h2 className="w-[505px] font-display text-display-lg text-foreground">
            <span className="block">{t('reporting.headingLine1')}</span>
            <span className="block">{t('reporting.headingLine2')}</span>
          </h2>
          <p className="font-sans text-body text-text-muted-alt">{t('reporting.subtitle')}</p>
        </header>

        <div aria-hidden="true" className="ri-flow">
          <img src="/images/sections/reporting/flow-lines-top.svg" alt="" className="absolute left-[33px] top-[259px] h-[141px] w-[1374.5px] max-w-none" />
          <img src="/images/sections/reporting/flow-lines-mid.svg" alt="" className="absolute left-[32px] top-[320px] h-[160px] w-[1373.68px] max-w-none" />
          <img src="/images/sections/reporting/flow-lines-bot.svg" alt="" className="absolute right-[29px] top-[480px] h-px w-[790px] max-w-none" />
          <img src="/images/sections/reporting/analyze-frame.svg" alt="" className="absolute left-[788px] top-[310px] h-[260px] w-[199px] max-w-none" />
          <img src="/images/sections/reporting/alert.svg" alt="" className="ri-floating absolute left-[913px] top-[360px] size-[58px] will-change-transform" />
          <img src="/images/sections/reporting/database.svg" alt="" className="ri-floating absolute left-[885px] top-[472px] size-[58px] will-change-transform" />

          <div className="absolute left-[502px] top-[485px] flex h-[31px] w-[85px] items-center justify-center gap-1 rounded-full border border-border-medium bg-card p-1 drop-shadow-card-inner">
            <img src="/images/sections/reporting/pill-icon-1.svg" alt="" className="size-[23px]" />
            <img src="/images/sections/reporting/pill-icon-2.svg" alt="" className="size-[23px]" />
            <img src="/images/sections/reporting/pill-icon-3.svg" alt="" className="size-[23px]" />
          </div>

          <div className="absolute left-[1086px] top-[400px] flex h-[80px] w-[290px] items-center gap-[10px]">
            <div className="flex h-[80px] w-[90px] flex-wrap content-center items-center justify-center gap-1 overflow-clip rounded-card border border-brand bg-card p-5">
              {Array.from({ length: 6 }).map((_, i) => (
                <span key={`act1-${i}`} className="size-3 shrink-0 rounded-md" style={{ backgroundImage: dotGradient }}></span>
              ))}
            </div>
            <div className="flex h-[80px] w-[90px] flex-wrap content-center items-center justify-center gap-1 overflow-clip rounded-card border border-border-light bg-card p-5">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={`act2-${i}`} className="size-3 shrink-0 rounded-full border border-border-softest bg-card"></span>
              ))}
            </div>
            <div className="flex h-[80px] w-[90px] flex-wrap content-center items-center justify-center gap-1 overflow-clip rounded-card border border-border-light bg-card p-5">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={`act3-${i}`} className="size-3 shrink-0 rounded-full border border-border-softest bg-surface-tint"></span>
              ))}
            </div>
          </div>

          {redDots.map((d, i) => (
            <span key={`r-${i}`} className="ri-red-dot absolute size-3 rounded-md will-change-transform" style={{ left: `${d.x}px`, top: `${d.y}px`, backgroundImage: dotGradient }}></span>
          ))}
          {grayDots.map((d, i) => (
            <span key={`g-${i}`} className="absolute size-3 rounded-full border border-border-softest bg-surface-tint" style={{ left: `${d.x}px`, top: `${d.y}px` }}></span>
          ))}
        </div>

        <div className="absolute left-[59px] top-[546px] flex w-[1321px] items-start gap-[19px]">
          {steps.map((s) => (
            <div key={s.num} className="ri-step flex min-w-0 flex-1 flex-col items-center">
              <div className="flex items-center justify-center gap-3 overflow-clip rounded-section px-3 py-2 font-sans font-medium text-eyebrow uppercase whitespace-nowrap" style={{ backgroundImage: pillGradient }}>
                <span className="text-white/70">{s.num}</span>
                <span className="text-white">{s.label}</span>
              </div>
              <p className="mt-3 px-3 text-center font-sans text-body-sm text-text-muted-alt">{s.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile steps */}
      <div className="relative block py-12 sm:py-16 lg:hidden">
        <span aria-hidden="true" className="pointer-events-none absolute left-2 top-0 h-full w-px bg-border-light mix-blend-multiply"></span>
        <span aria-hidden="true" className="pointer-events-none absolute right-2 top-0 h-full w-px bg-border-light mix-blend-multiply"></span>

        <div className="mx-auto w-full max-w-landing px-5">
          <header className="ri-header mx-auto flex max-w-[505px] flex-col items-center gap-6 text-center">
            <p className="font-sans text-eyebrow uppercase text-brand">{t('reporting.eyebrow')}</p>
            <h2 className="font-display text-foreground text-balance text-display-2sm leading-10">
              <span className="block">{t('reporting.headingLine1')}</span>
              <span className="block">{t('reporting.headingLine2')}</span>
            </h2>
            <p className="font-sans text-body text-text-muted-alt text-pretty">{t('reporting.subtitle')}</p>
          </header>

          <div className="mx-auto mt-12 flex max-w-[440px] flex-col gap-[19px]">
            {steps.map((s, i) => (
              <article key={s.num} className="ri-step flex w-full flex-col items-center gap-2">
                <div className="relative h-[140px] w-full overflow-hidden">
                  <img src={`/images/sections/reporting/mobile/step-${i + 1}-${s.slug}.svg`} alt={`${s.label} visualization`} aria-hidden="true" className="block size-full" loading="lazy" decoding="async" />
                </div>
                <div className="inline-flex items-center justify-center gap-3 overflow-clip rounded-section px-3 py-2 font-sans font-medium text-eyebrow uppercase whitespace-nowrap" style={{ backgroundImage: pillGradient }}>
                  <span className="text-white/70">{s.num}</span>
                  <span className="text-white">{s.label}</span>
                </div>
                <div className="flex w-full items-center overflow-clip p-3" style={{ backgroundImage: 'radial-gradient(ellipse 90% 60% at center, white 0%, transparent 100%)' }}>
                  <p className="w-full text-center font-sans text-body-sm text-text-muted-alt">{s.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

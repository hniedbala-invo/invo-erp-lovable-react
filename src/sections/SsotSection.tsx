import { useRef } from 'react'
import { gsap } from 'gsap'
import { Bell, BarChart3, Wrench, Coins } from 'lucide-react'
import { t } from '@/i18n'
import { cn } from '@/lib/utils'
import { Card } from '@/components/ui/card'
import { useGsapContext } from '@/hooks/use-gsap'

export function SsotSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const targets = [
    { value: 'demand', label: t('ssot.targets.demand'), Icon: BarChart3, active: true },
    { value: 'operations', label: t('ssot.targets.operations'), Icon: Wrench, active: false },
    { value: 'financials', label: t('ssot.targets.financials'), Icon: Coins, active: false },
  ]

  useGsapContext(sectionRef, () => {
    const tl = gsap.timeline({
      defaults: { ease: 'power2.out', duration: 0.6 },
      scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', toggleActions: 'play none none none', once: true },
    })
    tl.fromTo('.ssot-reveal', { y: 24, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, immediateRender: false })

    gsap.to('.ssot-hub-glow', {
      opacity: 0.6, duration: 1.8, ease: 'sine.inOut', yoyo: true, repeat: -1,
      scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', end: 'bottom top', toggleActions: 'play pause resume pause' },
    })
  })

  return (
    <section ref={sectionRef} className="relative bg-background pt-12 pb-10 lg:py-16">
      <div className="mx-auto w-full max-w-landing px-5">
        <header className="mx-auto flex max-w-heading-sm flex-col items-center gap-8 text-center">
          <h2 className="ssot-reveal font-display text-balance text-display-sm lg:text-display-sm">
            <span className="text-foreground/40">{t('ssot.headingDim')}</span>
            <span className="block text-foreground">{t('ssot.headingEmphasis')}</span>
          </h2>
          <p className="ssot-reveal font-sans text-body text-text-muted-alt text-pretty">{t('ssot.subtitle')}</p>
        </header>

        <div className="ssot-reveal mt-12 lg:mt-16">
          {/* Desktop hub diagram */}
          <div className="relative mx-auto hidden h-[184px] w-[896px] lg:block">
            <svg aria-hidden="true" className="pointer-events-none absolute inset-0 z-0" viewBox="0 0 896 184" fill="none">
              <defs>
                <linearGradient id="ssot-active-grad" gradientUnits="userSpaceOnUse" x1="320" y1="0" x2="664" y2="0">
                  <stop offset="0" stopColor="#E8261B" />
                  <stop offset="1" stopColor="#FF8780" />
                </linearGradient>
              </defs>
              <path d="M320 92.5 H405" stroke="url(#ssot-active-grad)" strokeWidth="1" />
              <path d="M505 92.5 H664" stroke="#E2E2E2" strokeWidth="1" />
              <path d="M505 92.5 H571.43 C578.06 92.5 583.43 87.13 583.43 80.5 V39.5 C583.43 32.87 588.81 27.5 595.43 27.5 H664" stroke="url(#ssot-active-grad)" strokeWidth="1" />
              <path d="M505 92.5 H571.43 C578.06 92.5 583.43 97.87 583.43 104.5 V145.5 C583.43 152.13 588.81 157.5 595.43 157.5 H664" stroke="#E2E2E2" strokeWidth="1" />
            </svg>

            <svg aria-hidden="true" className="pointer-events-none absolute inset-0 z-20" viewBox="0 0 896 184" fill="none">
              <circle cx="320" cy="92.5" r="3" fill="#ffffff" stroke="#E8261B" strokeWidth="1" />
              <circle cx="664" cy="27.5" r="3" fill="#ffffff" stroke="#E8261B" strokeWidth="1" />
              <circle cx="664" cy="92.5" r="3" fill="#ffffff" stroke="#E2E2E2" strokeWidth="1" />
              <circle cx="664" cy="157.5" r="3" fill="#ffffff" stroke="#E2E2E2" strokeWidth="1" />
            </svg>

            <div className="absolute" style={{ left: 0, top: '63px', width: '320px' }}>
              <div aria-hidden="true" className="absolute h-14 w-72 rounded-card border border-border-strong bg-card shadow-card-inner" style={{ left: '16px', top: '17px' }}></div>
              <div aria-hidden="true" className="absolute h-14 w-76 rounded-card border border-border-strong bg-card shadow-card-inner" style={{ left: '8px', top: '9px' }}></div>
              <Card className="relative z-10 flex h-15 w-80 items-center gap-2 border-brand py-1 pl-1 pr-3 drop-shadow-order-glow">
                <span className="flex size-[51px] shrink-0 items-center justify-center rounded-card bg-brand-bg-light">
                  <Bell strokeWidth={1.5} className="size-6 text-brand" />
                </span>
                <span className="flex flex-col gap-0.5 whitespace-nowrap">
                  <span className="font-sans text-body font-medium text-brand">{t('ssot.event.title')}</span>
                  <span className="font-sans text-body-sm text-text-muted-alt">{t('ssot.event.body')}</span>
                </span>
              </Card>
            </div>

            <div className="absolute z-10 flex items-center justify-center rounded-3xl border border-border-medium bg-surface-tint-2 p-1.5 drop-shadow-card-lift" style={{ left: '405px', top: '42px' }}>
              <span
                aria-hidden="true"
                className="ssot-hub-glow pointer-events-none absolute -inset-6 -z-10 rounded-[40px] opacity-0 will-change-[opacity]"
                style={{ backgroundImage: 'radial-gradient(closest-side, rgba(232,38,27,0.6), rgba(255,135,128,0.2) 60%, transparent 80%)' }}
              ></span>
              <span className="flex size-22 items-center justify-center overflow-hidden rounded-section" style={{ backgroundImage: 'var(--gradient-brand)' }}>
                <img src="/images/logo/invo-glyph.svg" alt="INVO" className="size-11 brightness-0 invert" />
              </span>
            </div>

            {targets.map((tgt, i) => (
              <div
                key={tgt.value}
                className={cn('absolute z-10 flex h-[56px] w-[230px] items-center gap-1 rounded-card border bg-card p-3 transition-colors duration-200', tgt.active ? 'border-brand' : 'border-border-strong')}
                style={{ left: '664px', top: `${i * 64}px` }}
              >
                <span className={cn('flex size-8 shrink-0 items-center justify-center', tgt.active ? 'text-brand' : 'text-foreground/70')}>
                  <tgt.Icon strokeWidth={1.5} className="size-5" />
                </span>
                <span className="font-sans text-body font-medium text-foreground">{tgt.label}</span>
              </div>
            ))}
          </div>

          {/* Mobile svg */}
          <div className="relative mx-auto w-80 lg:hidden">
            <img src="/images/sections/ssot/ssot-flow-mobile.svg" alt={t('ssot.alt')} className="block w-full" />
            <span
              aria-hidden="true"
              className="ssot-hub-glow pointer-events-none absolute left-1/2 top-[42%] size-[140px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 will-change-[opacity]"
              style={{ backgroundImage: 'radial-gradient(closest-side, rgba(232,38,27,0.6), rgba(255,135,128,0.2) 60%, transparent 80%)' }}
            ></span>
          </div>
        </div>
      </div>
    </section>
  )
}

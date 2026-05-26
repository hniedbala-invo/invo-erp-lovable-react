import { useRef } from 'react'
import { gsap } from 'gsap'
import { t } from '@/i18n'
import { Card } from '@/components/ui/card'
import { useGsapContext } from '@/hooks/use-gsap'

const brandGradient = 'var(--gradient-brand-horizontal)'
const valueGradient = 'var(--gradient-value)'

const gradTextStyle = (g: string) =>
  ({
    background: g,
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    color: 'transparent',
  }) as const

function PillarIcon({ i }: { i: number }) {
  const gid = `cee-grad-${i}`
  const fill = `url(#${gid})`
  return (
    <svg aria-hidden="true" className="size-8 shrink-0" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0.24" stopColor="#e8261b" />
          <stop offset="1.03" stopColor="#ff8780" />
        </linearGradient>
      </defs>
      {i === 0 && (
        <>
          <rect x="3" y="4" width="24" height="4" rx="2" fill={fill} stroke="white" />
          <rect x="3" y="10" width="24" height="12" rx="3" fill={fill} stroke="white" />
          <rect x="3" y="24" width="24" height="4" rx="2" fill={fill} stroke="white" />
        </>
      )}
      {i === 1 && (
        <>
          <rect x="3" y="3" width="10" height="10" rx="3" fill={fill} />
          <rect x="16" y="2" width="12" height="12" rx="3" fill={fill} stroke="white" />
          <rect x="2" y="16" width="12" height="12" rx="3" fill={fill} stroke="white" />
          <rect x="17" y="17" width="10" height="10" rx="3" fill={fill} />
        </>
      )}
      {i === 2 && (
        <>
          <rect x="3" y="13" width="6" height="6" rx="2" fill={fill} stroke="white" />
          <rect x="12" y="7" width="6" height="18" rx="2" fill={fill} stroke="white" />
          <rect x="21" y="2" width="6" height="28" rx="2" fill={fill} stroke="white" />
        </>
      )}
    </svg>
  )
}

export function ConfigureExtendEvolveSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const pillars = Array.from({ length: 3 }, (_, i) => ({
    label: t(`configureExtendEvolve.pillars[${i}].label`),
    body: t(`configureExtendEvolve.pillars[${i}].body`),
  }))

  useGsapContext(sectionRef, () => {
    const tl = gsap.timeline({
      defaults: { ease: 'power2.out', duration: 0.6 },
      scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', toggleActions: 'play none none none', once: true },
    })
    tl.fromTo('.cee-title', { y: 16, opacity: 0 }, { y: 0, opacity: 1, immediateRender: false })
      .fromTo('.cee-card', { y: 20, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, immediateRender: false }, '-=0.3')
      .fromTo('.cee-photo', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, immediateRender: false }, '-=0.5')
      .fromTo('.cee-callout', { y: 16, opacity: 0, scale: 0.95 }, { y: 0, opacity: 1, scale: 1, immediateRender: false }, '-=0.4')
  })

  return (
    <section ref={sectionRef} className="relative bg-background pt-12 pb-10 lg:pt-32 lg:pb-16">
      <div className="mx-auto w-full max-w-landing px-5">
        <div className="mx-auto flex max-w-[873px] flex-col gap-6 lg:gap-9">
          <h2 className="cee-title font-display text-foreground text-balance text-display-sm lg:text-display-sm">
            <span className="block">{t('configureExtendEvolve.headingLine1')}</span>
            <span className="block">{t('configureExtendEvolve.headingLine2')}</span>
          </h2>

          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-5">
            <div className="flex w-full shrink-0 flex-col gap-3 lg:w-[315px]">
              {pillars.map((p, i) => (
                <Card key={p.label} className="cee-card flex flex-col gap-2 p-4">
                  <div className="flex items-center gap-1.5">
                    <PillarIcon i={i} />
                    <h3 className="font-display text-display-5xs text-foreground">{p.label}</h3>
                  </div>
                  <p className="font-sans text-body-sm text-text-muted-alt">{p.body}</p>
                </Card>
              ))}
            </div>

            <div className="flex w-full flex-col gap-3 lg:contents">
              <div className="cee-photo relative w-full overflow-clip rounded-card aspect-[350/226] lg:aspect-auto lg:h-[348px] lg:w-[538px]">
                <img src="/images/sections/team-photo.webp" alt="INVO ERP product engineering team" className="absolute inset-0 size-full object-cover" loading="lazy" decoding="async" />
                <div className="cee-callout absolute right-1 bottom-1 hidden h-35 w-40 flex-col justify-between overflow-clip rounded-cta bg-card p-5 leading-none lg:flex">
                  <p className="flex items-start whitespace-nowrap">
                    <span className="font-display text-display-xl" style={gradTextStyle(valueGradient)}>80</span>
                    <span className="font-display text-display-3xs" style={gradTextStyle(brandGradient)}>+</span>
                  </p>
                  <p className="font-display text-display-5xs leading-tight text-foreground">In-house product engineers</p>
                </div>
              </div>

              <div className="cee-callout flex items-center justify-between gap-4 rounded-card border border-border-light bg-card px-4 py-4 lg:hidden">
                <p className="font-display text-display-5xs leading-tight text-foreground max-w-[160px]">{t('configureExtendEvolve.engineersLabel')}</p>
                <p className="flex items-start whitespace-nowrap leading-none">
                  <span className="font-display text-display-sm" style={gradTextStyle(valueGradient)}>80</span>
                  <span className="font-display text-display-3xs" style={gradTextStyle(brandGradient)}>+</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

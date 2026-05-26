import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { t, tRaw } from '@/i18n'
import { DotGridBackground, gridCellUrl, dotGridMobileSvg } from '@/components/atoms'
import { Button } from '@/components/ui/button'
import { HeroMetricCard, HeroMetricCardCompact } from '@/components/molecules'
import { useGsapContext, useCardHover } from '@/hooks/use-gsap'

gsap.registerPlugin(ScrollTrigger)

const gridMaskStyle = {
  maskImage: 'radial-gradient(ellipse 75% 75% at 50% 50%, black 0%, black 50%, transparent 100%)',
  WebkitMaskImage: 'radial-gradient(ellipse 75% 75% at 50% 50%, black 0%, black 50%, transparent 100%)',
}
const tabletGridStyle = {
  backgroundImage: `url("${gridCellUrl}")`,
  backgroundSize: '85px 85px',
  maskImage: 'radial-gradient(ellipse 80% 75% at 50% 50%, black 0%, black 58%, transparent 100%)',
  WebkitMaskImage: 'radial-gradient(ellipse 80% 75% at 50% 50%, black 0%, black 58%, transparent 100%)',
}

const TYPE_SPEED = 70
const DELETE_SPEED = 35
const HOLD_AFTER_TYPED = 1800
const HOLD_AFTER_DELETED = 350

const M = {
  meals: { title: t('hero.metrics.meals.title'), value: t('hero.metrics.meals.value'), delta: t('hero.metrics.meals.delta'), caption: t('hero.metrics.meals.caption') },
  ontime: { title: t('hero.metrics.ontime.title'), value: t('hero.metrics.ontime.value'), delta: t('hero.metrics.ontime.delta'), caption: t('hero.metrics.ontime.caption') },
  diet: { title: t('hero.metrics.diet.title'), value: t('hero.metrics.diet.value'), delta: t('hero.metrics.diet.delta'), caption: t('hero.metrics.diet.caption') },
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const card1Ref = useRef<HTMLDivElement | null>(null)
  const card2Ref = useRef<HTMLDivElement | null>(null)
  const card3Ref = useRef<HTMLDivElement | null>(null)

  const phrases = tRaw<string[]>('hero.phrases')
  const [typed, setTyped] = useState('')

  useGsapContext(sectionRef, () => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.7, immediateRender: false } })
    tl.fromTo('.hero-eyebrow', { y: 12, opacity: 0 }, { y: 0, opacity: 1 })
      .fromTo('.hero-headline-line-1', { y: 16, opacity: 0 }, { y: 0, opacity: 1 }, '-=0.4')
      .fromTo('.hero-headline-line-2', { y: 16, opacity: 0 }, { y: 0, opacity: 1 }, '-=0.45')
      .fromTo('.hero-subhead', { y: 12, opacity: 0 }, { y: 0, opacity: 1 }, '-=0.3')
      .fromTo('.hero-cta-group > *', { y: 12, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08 }, '-=0.3')
      .fromTo(
        '.hero-metric-card',
        { y: -40, opacity: 0, scale: 0.7 },
        { y: 0, opacity: 1, scale: 1, stagger: 0.12, duration: 0.9, ease: 'back.out(1.4)', clearProps: 'transform' },
        '-=0.5',
      )

    const scrollHideTl = gsap.timeline({
      scrollTrigger: { trigger: sectionRef.current, start: 'top top-=400', end: 'top top-=1300', scrub: 1 },
    })
    scrollHideTl
      .to('.hero-metric-card-l, .hero-metric-card-r, .hero-metric-card-m', { y: 900, scale: 0.5, ease: 'sine.inOut' }, 0)
      .to('.hero-metric-card-l, .hero-metric-card-r, .hero-metric-card-m', { opacity: 0, ease: 'sine.out' }, 0.8)
  })

  // Typewriter
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null
    let phraseIdx = 0
    let deleting = false
    let current = ''

    const tick = () => {
      const phrase = phrases[phraseIdx]
      if (!phrase) return
      if (deleting) {
        current = phrase.slice(0, Math.max(0, current.length - 1))
        setTyped(current)
        if (current.length === 0) {
          deleting = false
          phraseIdx = (phraseIdx + 1) % phrases.length
          timer = setTimeout(tick, HOLD_AFTER_DELETED)
          return
        }
        timer = setTimeout(tick, DELETE_SPEED)
      } else {
        current = phrase.slice(0, current.length + 1)
        setTyped(current)
        if (current.length === phrase.length) {
          deleting = true
          timer = setTimeout(tick, HOLD_AFTER_TYPED)
          return
        }
        timer = setTimeout(tick, TYPE_SPEED)
      }
    }

    timer = setTimeout(tick, 800)
    return () => {
      if (timer) clearTimeout(timer)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useCardHover(card1Ref)
  useCardHover(card2Ref)
  useCardHover(card3Ref)

  return (
    <section ref={sectionRef} className="relative isolate overflow-hidden bg-background">
      <DotGridBackground mobile={false} />

      <div
        aria-hidden="true"
        className="hero-halo pointer-events-none absolute left-1/2 top-1/3 -z-5 h-127 w-267 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-90 will-change-transform [background:radial-gradient(50%_50%_at_50%_50%,rgb(255_255_255/1)_58.65%,rgb(255_255_255/0)_100%)]"
      ></div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 z-[1] hidden h-full w-full max-w-page-frame -translate-x-1/2 lg:block"
      >
        <span className="absolute -left-px top-68 h-13 w-[3px] rounded-sm bg-primary"></span>
        <span className="absolute -right-px top-182 h-13 w-[3px] rounded-sm bg-primary"></span>
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] block lg:hidden">
        <span className="absolute left-2 top-11 h-10 w-0.5 rounded-px bg-primary"></span>
        <span className="absolute right-2 top-134 h-10 w-0.5 rounded-px bg-primary"></span>
      </div>

      <div className="relative mx-auto w-full max-w-page-frame px-3 md:px-8 xl:min-h-225">
        <div className="flex flex-col items-center pt-12 pb-8 lg:pt-40 lg:pb-40">
          <div className="flex flex-col items-center gap-3">
            <span className="hero-eyebrow inline-flex items-center justify-center rounded-md border border-border-light bg-card px-2.5 py-1.5 font-sans text-body-xs font-medium uppercase text-foreground whitespace-nowrap">
              {t('hero.eyebrow').toUpperCase()}
            </span>

            <div className="flex flex-col items-center gap-6">
              <h1 className="text-center font-display max-w-full text-display-lg md:text-display-xl lg:text-display-2xl lg:max-w-239">
                <span className="hero-headline-line-1 block">{t('hero.headline')}</span>
                <span className="hero-headline-line-2 mt-1 block text-center min-h-[calc(2lh+8px)] md:mt-0.5 md:min-h-0 px-2">
                  <span className="red-pill hero-typed-pill !inline box-decoration-clone">
                    <span aria-live="polite" className="inline">
                      {typed}
                      <span className="hero-typed-cursor inline-block w-0.5 -mb-1 align-baseline bg-current" aria-hidden="true"></span>
                    </span>
                  </span>
                </span>
              </h1>

              <p className="hero-subhead max-w-144 text-balance text-center font-sans text-body text-foreground lg:text-text-muted-alt">
                {t('hero.subhead')}
              </p>
            </div>
          </div>

          <div className="hero-cta-group mt-10 flex flex-wrap items-center justify-center gap-3 lg:mt-16">
            <Button asChild variant="primary"><a href="#contact">{t('cta.bookDemo')}</a></Button>
            <Button asChild variant="secondary"><a href="#how-it-works">{t('cta.seeHow')}</a></Button>
          </div>
        </div>

        {/* Mobile grid */}
        <div className="relative mx-1 mt-13 grid aspect-[7/8] grid-cols-7 grid-rows-8 sm:hidden">
          <div
            aria-hidden="true"
            className="hero-grid-svg pointer-events-none absolute inset-0 -z-10 overflow-hidden"
            style={gridMaskStyle}
            dangerouslySetInnerHTML={{ __html: dotGridMobileSvg }}
          ></div>

          <div ref={card2Ref} className="hero-metric-card col-span-3 col-start-5 row-span-3 row-start-1">
            <HeroMetricCardCompact title={M.ontime.title} value={M.ontime.value} delta={M.ontime.delta} iconSrc="/images/icons/metric/on-time-delivery.svg" />
          </div>
          <div ref={card1Ref} className="hero-metric-card col-span-3 col-start-1 row-span-3 row-start-2">
            <HeroMetricCardCompact title={M.meals.title} value={M.meals.value} delta={M.meals.delta} iconSrc="/images/icons/metric/meals-today.svg" />
          </div>
          <div ref={card3Ref} className="hero-metric-card col-span-3 col-start-2 row-span-3 row-start-6">
            <HeroMetricCardCompact title={M.diet.title} value={M.diet.value} delta={M.diet.delta} iconSrc="/images/icons/metric/diet-accuracy.svg" />
          </div>
        </div>

        {/* Tablet */}
        <div className="relative mx-4 mt-8 hidden h-90 sm:block xl:hidden">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" style={tabletGridStyle}></div>
          <div className="hero-metric-card absolute left-0 top-0">
            <HeroMetricCard title={M.meals.title} value={M.meals.value} delta={M.meals.delta} caption={M.meals.caption} iconSrc="/images/icons/metric/meals-today.svg" />
          </div>
          <div className="hero-metric-card absolute right-0 top-0 lg:top-[85px]">
            <HeroMetricCard title={M.diet.title} value={M.diet.value} delta={M.diet.delta} caption={M.diet.caption} iconSrc="/images/icons/metric/diet-accuracy.svg" />
          </div>
          <div className="hero-metric-card absolute left-[calc(50%-127px)] top-[170px]">
            <HeroMetricCard title={M.ontime.title} value={M.ontime.value} delta={M.ontime.delta} caption={M.ontime.caption} iconSrc="/images/icons/metric/on-time-delivery.svg" />
          </div>
        </div>

        {/* Desktop floating */}
        <div aria-hidden="false" className="pointer-events-none absolute left-1/2 top-6 hidden aspect-[1440/935] w-full max-w-page-frame -translate-x-1/2 xl:block">
          <div className="hero-metric-card hero-metric-card-l pointer-events-auto absolute left-[8.889%] top-[45.35%]">
            <HeroMetricCard title={M.meals.title} value={M.meals.value} delta={M.meals.delta} caption={` ${M.meals.caption}`} iconSrc="/images/icons/metric/meals-today.svg" />
          </div>
          <div className="hero-metric-card hero-metric-card-r pointer-events-auto absolute left-[73.68%] top-[54.55%]">
            <HeroMetricCard title={M.diet.title} value={M.diet.value} delta={M.diet.delta} caption={` ${M.diet.caption}`} iconSrc="/images/icons/metric/diet-accuracy.svg" />
          </div>
          <div className="hero-metric-card hero-metric-card-m pointer-events-auto absolute left-[38.33%] top-[63.64%]">
            <HeroMetricCard title={M.ontime.title} value={M.ontime.value} delta={M.ontime.delta} caption={` ${M.ontime.caption}`} iconSrc="/images/icons/metric/on-time-delivery.svg" />
          </div>
        </div>
      </div>
    </section>
  )
}

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { t } from '@/i18n'
import { cn } from '@/lib/utils'
import { SectionHeader, ProblemCard, OutcomeChip } from '@/components/molecules'
import { useGsapContext } from '@/hooks/use-gsap'

const PROBLEM_SLUGS = ['scattered-intake', 'manual-planning', 'zero-visibility', 'siloed-data', 'reactive-decisions']

const leadsToGradient = {
  background: 'var(--gradient-ssot-active)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
  color: 'transparent',
} as const

export function ProblemSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const sliderRef = useRef<HTMLUListElement | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const problems = PROBLEM_SLUGS.map((slug, i) => ({
    slug,
    title: t(`problem.cards[${i}].title`),
    description: t(`problem.cards[${i}].description`),
  }))
  const outcomes = PROBLEM_SLUGS.map((_, i) => t(`problem.outcomes[${i}]`))

  function scrollToIndex(idx: number) {
    const wrapper = sliderRef.current
    if (!wrapper) return
    const items = wrapper.querySelectorAll<HTMLElement>('[data-problem-slide]')
    const item = items[idx]
    if (!item) return
    const wrapperRect = wrapper.getBoundingClientRect()
    const itemRect = item.getBoundingClientRect()
    const offset = itemRect.left - wrapperRect.left - (wrapperRect.width - itemRect.width) / 2
    wrapper.scrollTo({ left: wrapper.scrollLeft + offset, behavior: 'smooth' })
  }

  const prev = () => {
    const n = Math.max(0, activeIndex - 1)
    setActiveIndex(n)
    scrollToIndex(n)
  }
  const next = () => {
    const n = Math.min(problems.length - 1, activeIndex + 1)
    setActiveIndex(n)
    scrollToIndex(n)
  }

  useEffect(() => {
    const wrapper = sliderRef.current
    if (!wrapper) return
    let scrollTimer: ReturnType<typeof setTimeout> | null = null
    const onScroll = () => {
      if (scrollTimer) clearTimeout(scrollTimer)
      scrollTimer = setTimeout(() => {
        const items = wrapper.querySelectorAll<HTMLElement>('[data-problem-slide]')
        const center = wrapper.scrollLeft + wrapper.clientWidth / 2
        let closest = 0
        let minDist = Infinity
        items.forEach((el, i) => {
          const elCenter = el.offsetLeft + el.offsetWidth / 2
          const d = Math.abs(elCenter - center)
          if (d < minDist) {
            minDist = d
            closest = i
          }
        })
        setActiveIndex((prevIdx) => (prevIdx !== closest ? closest : prevIdx))
      }, 80)
    }
    wrapper.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      wrapper.removeEventListener('scroll', onScroll)
      if (scrollTimer) clearTimeout(scrollTimer)
    }
  }, [])

  useGsapContext(sectionRef, () => {
    const tl = gsap.timeline({
      defaults: { ease: 'power2.out', duration: 0.6 },
      scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', toggleActions: 'play none none none', once: true },
    })
    tl.fromTo('.problem-heading > *', { y: 16, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, immediateRender: false })
      .fromTo('.problem-card', { y: 24, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, immediateRender: false }, '-=0.3')
      .fromTo('.problem-leads-to', { y: 16, opacity: 0 }, { y: 0, opacity: 1, immediateRender: false }, '-=0.2')
      .fromTo('.problem-outcome', { y: 16, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.06, immediateRender: false }, '-=0.3')
  })

  return (
    <section ref={sectionRef} className="relative bg-background py-12 lg:py-16">
      <div className="mx-auto w-full max-w-landing px-5 lg:px-8">
        <SectionHeader
          eyebrow={t('problem.eyebrow')}
          dim={t('problem.headingDim')}
          emphasis={t('problem.headingEmphasis')}
          align="left"
          maxWidth="!mx-0 lg:max-w-problem-heading"
          headingLayout="inline"
          revealClass="problem-heading"
        />

        <ul
          ref={sliderRef}
          className="mt-12 lg:mt-18 lg:-mx-3 flex gap-3 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 scrollbar-none sm:grid sm:grid-cols-2 sm:gap-3 sm:overflow-visible sm:px-0 sm:mx-0 sm:pb-0 lg:grid-cols-5 lg:gap-0"
        >
          {problems.map((p, idx) => (
            <li
              key={p.slug}
              data-problem-slide={idx}
              className="problem-card flex flex-col shrink-0 w-[280px] snap-center sm:w-auto sm:shrink"
            >
              <div className="drop-shadow-card-lift">
                <ProblemCard
                  title={p.title}
                  description={p.description}
                  iconSrc={`/images/icons/problem/${p.slug}.svg`}
                  diagramSrc={`/images/sections/problem-cards/${p.slug}.webp`}
                />
              </div>

              <div className="problem-leads-to flex h-12 items-center justify-center gap-3 rounded-section border border-border-light bg-surface-tint-2 px-3 lg:h-16">
                <p className="font-display text-display-5xs whitespace-nowrap lg:hidden" style={leadsToGradient}>
                  {t('problem.leadsToShort')}
                </p>
                {idx === 2 && (
                  <p className="hidden font-display text-display-4xs whitespace-nowrap lg:block" style={leadsToGradient}>
                    {t('problem.leadsTo')}
                  </p>
                )}
                <img
                  src="/images/icons/problem/chevron.svg"
                  alt=""
                  aria-hidden="true"
                  className={cn('h-4 w-3 shrink-0', idx === 2 && 'lg:hidden')}
                  width={12}
                  height={16}
                />
              </div>

              <OutcomeChip className="problem-outcome" label={outcomes[idx] ?? ''} iconSrc="/images/icons/outcome/outcome-warning.svg" />
            </li>
          ))}
        </ul>

        <div className="problem-pagination flex flex-col items-center gap-7 sm:hidden">
          <div className="flex items-center gap-1" aria-hidden="true">
            {problems.map((_, idx) => (
              <span
                key={idx}
                className={cn(
                  'h-1 rounded-full bg-border-strong transition-[width] duration-300 ease-smooth',
                  idx === activeIndex ? 'pagination-dot-active w-18' : 'w-4',
                )}
              ></span>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label={t('problem.prevAria')}
              disabled={activeIndex === 0}
              onClick={prev}
              className={cn(
                'inline-flex size-10 items-center justify-center rounded-cta border border-border-soft bg-card text-brand transition-colors duration-300 ease-smooth hover:border-brand hover:bg-brand-bg-light cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
                activeIndex === 0 && 'opacity-40 cursor-not-allowed',
              )}
            >
              <svg viewBox="0 0 24 24" fill="none" className="size-6" aria-hidden="true">
                <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              aria-label={t('problem.nextAria')}
              disabled={activeIndex === problems.length - 1}
              onClick={next}
              className={cn(
                'inline-flex size-10 items-center justify-center rounded-cta border border-border-soft bg-card text-brand transition-colors duration-300 ease-smooth hover:border-brand hover:bg-brand-bg-light cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
                activeIndex === problems.length - 1 && 'opacity-40 cursor-not-allowed',
              )}
            >
              <svg viewBox="0 0 24 24" fill="none" className="size-6" aria-hidden="true">
                <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

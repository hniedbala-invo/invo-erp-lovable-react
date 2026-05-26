import { useRef } from "react";
import { gsap } from "gsap";
import { Inbox, CalendarCheck2, Play, BarChart3 } from "lucide-react";
import { t } from "@/i18n";
import { IndustryTabs } from "@/components/tabs-organisms";
import { SectionHeader, SolutionCard, StatBlock } from "@/components/molecules";
import { SolutionCurves, PixelGridPattern } from "@/components/atoms";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AppFooter } from "@/components/AppFooter";
import { useGsapContext } from "@/hooks/use-gsap";

/* ============ IndustryTabsSection ============ */
export function IndustryTabsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useGsapContext(sectionRef, () => {
    gsap.fromTo(
      ".industry-tabs-reveal",
      { y: 24, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.7, ease: "power2.out", immediateRender: false,
        scrollTrigger: { trigger: sectionRef.current, start: "top 85%", toggleActions: "play none none none", once: true },
      },
    );
  });
  return (
    <section ref={sectionRef} className="relative bg-background pt-1 sm:pt-0 pb-0 lg:pb-16">
      <div className="mx-auto w-full max-w-landing px-2 lg:px-5">
        <div className="industry-tabs-reveal">
          <IndustryTabs />
        </div>
      </div>
    </section>
  );
}

/* ============ TrustBandSection ============ */
export function TrustBandSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useGsapContext(sectionRef, () => {
    gsap.fromTo(
      ".trust-reveal",
      { y: 24, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.6, stagger: 0.15, ease: "power2.out", immediateRender: false,
        scrollTrigger: { trigger: sectionRef.current, start: "top 85%", toggleActions: "play none none none", once: true },
      },
    );
  });
  return (
    <section ref={sectionRef} className="relative border-b border-border-medium bg-background">
      <div className="mx-auto w-full max-w-landing px-5 md:px-8">
        <div className="flex flex-col gap-8 py-12 md:gap-[47px] lg:max-w-trust lg:pt-12 lg:pb-12">
          <h2 className="trust-reveal font-sans font-medium leading-none tracking-[-0.72px] text-foreground text-2xl text-balance lg:max-w-[520px]">
            {t("trustBand.heading")}
          </h2>
          <div className="trust-reveal flex flex-col gap-7.5 md:flex-row md:gap-7.5">
            <StatBlock value={1_000_000} className="md:w-[432px]">{t("trustBand.stats.units.label")}</StatBlock>
            <StatBlock value={600} suffix={t("trustBand.stats.facilities.suffix")} className="md:w-[431px]">{t("trustBand.stats.facilities.label")}</StatBlock>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ SolutionSection ============ */
const SOLUTION_META = [
  { slug: "demand", icon: Inbox },
  { slug: "plan", icon: CalendarCheck2 },
  { slug: "execute", icon: Play },
  { slug: "control", icon: BarChart3 },
];
const STICKY_TOPS = ["lg:top-20", "lg:top-45", "lg:top-70", "lg:top-95"];

export function SolutionSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cards = SOLUTION_META.map(({ slug, icon }, i) => ({
    slug,
    eyebrow: t(`solution.cards[${i}].eyebrow`),
    heading: t(`solution.cards[${i}].heading`),
    body: t(`solution.cards[${i}].body`),
    eyebrowIcon: icon,
  }));

  useGsapContext(sectionRef, () => {
    const tl = gsap.timeline({
      defaults: { ease: "power2.out", duration: 0.6 },
      scrollTrigger: { trigger: sectionRef.current, start: "top 75%", toggleActions: "play none none none", once: true },
    });
    tl.fromTo(".solution-heading > *", { y: 16, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, immediateRender: false })
      .fromTo(".solution-card", { y: 32, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.12, immediateRender: false, clearProps: "transform" }, "-=0.3");
  });

  return (
    <section ref={sectionRef} className="relative bg-background py-12 lg:py-16">
      <div className="mx-auto w-full max-w-landing px-5">
        <SectionHeader
          eyebrow={t("solution.eyebrow")}
          size="xl"
          dim={t("solution.headingDim")}
          emphasis={t("solution.headingEmphasis")}
          subtitle={t("solution.subtitle")}
          revealClass="solution-heading"
        />
        <SolutionCurves className="-mx-5 -mb-px mt-8 block w-[calc(100%+2.5rem)] max-w-page-frame lg:-mx-4 lg:mt-0 lg:w-[calc(100%+2rem)]" />
        <div className="mx-auto flex max-w-content flex-col gap-3 lg:mt-0 lg:gap-2">
          {cards.map((c, i) => (
            <SolutionCard
              key={c.slug}
              className={`solution-card lg:sticky ${STICKY_TOPS[i]}`}
              slug={c.slug}
              eyebrow={c.eyebrow}
              heading={c.heading}
              body={c.body}
              eyebrowIcon={c.eyebrowIcon}
              mockupSrc={`/images/sections/solution-cards/${c.slug}.webp`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ CtaFooterSection ============ */
export function CtaFooterSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useGsapContext(sectionRef, () => {
    gsap.fromTo(
      ".cta-footer-reveal",
      { y: 24, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.7, ease: "power2.out", stagger: 0.15, immediateRender: false,
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%", toggleActions: "play none none none", once: true },
      },
    );
  });
  return (
    <section ref={sectionRef} className="relative bg-background pt-0 lg:pt-16">
      <div className="mx-auto w-full max-w-landing px-5">
        <div className="cta-footer-reveal mx-auto w-full max-w-card-cta flex flex-col overflow-hidden rounded-section border border-border-soft bg-card">
          <div className="flex flex-col items-center gap-8 px-5 pt-8 pb-6 sm:px-8 sm:pt-12 sm:pb-8 lg:pt-16">
            <h2 className="flex flex-col items-center gap-2 text-center font-display text-display-sm sm:text-display-sm md:text-display-md lg:text-display-lg">
              <span className="text-foreground">
                <span className="block sm:inline">{t("ctaFooter.headingLine1")}</span>
                <span className="block sm:inline sm:before:content-['_']">{t("ctaFooter.headingLine2")}</span>
              </span>
              <Badge variant="chip" className="items-center">
                <PixelGridPattern />
                <span className="text-brand text-nowrap leading-none">{t("ctaFooter.emphasis")}</span>
                <PixelGridPattern mirror />
              </Badge>
            </h2>
            <Button asChild variant="primary"><a href="#contact">{t("cta.bookDemo")}</a></Button>
          </div>
          <img src="/images/sections/footer.webp" alt={t("ctaFooter.imageAlt")} className="block w-full px-1" width={1360} height={765} loading="lazy" decoding="async" />
        </div>
      </div>
      <AppFooter className="cta-footer-reveal mt-16 lg:mt-16" />
    </section>
  );
}

import { useRef, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCountUp } from "@/hooks/use-gsap";

/* ---------- HeroMetricCard ---------- */
export function HeroMetricCard({
  title, value, delta, iconSrc, caption, positive = true,
}: { title: string; value: string; delta: string; iconSrc: string; caption?: string; positive?: boolean }) {
  return (
    <div className="w-full h-auto sm:h-[171px] sm:w-[254px] overflow-clip rounded-card sm:rounded-[19.273px] border border-border-light bg-card pb-1 sm:pb-[5.782px] shadow-metric-card-mobile sm:shadow-card-outer">
      <div className="flex h-full flex-col justify-between rounded-xl sm:rounded-[13.333px] border-[0.833px] border-border-light bg-card p-4 sm:p-5 gap-3 sm:gap-0 shadow-card-inner">
        <div className="flex items-center gap-2 sm:gap-[6.667px]">
          <img src={iconSrc} alt="" aria-hidden="true" className="size-5 sm:size-5 shrink-0" width={20} height={20} />
          <p className="font-display text-[13px] sm:text-[13.333px] leading-none tracking-[-0.39px] sm:tracking-[-0.4px] text-foreground truncate">{title}</p>
        </div>
        <div className="flex flex-col gap-1.5 sm:gap-[6.667px]">
          <p className="font-display text-kpi-md sm:text-kpi-lg text-foreground whitespace-nowrap">{value}</p>
          <div className="flex items-baseline gap-1 sm:gap-[3.333px] font-sans font-medium text-[11px] sm:text-[11.667px] leading-none tracking-[-0.33px] sm:tracking-[-0.35px]">
            <span className={positive ? "text-success" : "text-primary"}>{delta}</span>
            {caption && <span className="text-muted-foreground">{caption}</span>}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- HeroMetricCardCompact ---------- */
export function HeroMetricCardCompact({
  title, value, delta, iconSrc, positive = true,
}: { title: string; value: string; delta: string; iconSrc: string; positive?: boolean }) {
  return (
    <div className="flex h-full w-full flex-col justify-between overflow-clip rounded-xl border-[0.833px] border-border-light bg-card p-3 drop-shadow-card-lift">
      <div className="flex items-center gap-1.5">
        <img src={iconSrc} alt="" aria-hidden="true" className="size-5 shrink-0" width={20} height={20} />
        <p className="font-display text-body-xs leading-none text-foreground truncate">{title}</p>
      </div>
      <div className="flex flex-col gap-1.5">
        <p className="font-display text-display-3xs text-foreground whitespace-nowrap">{value}</p>
        <div className="flex items-baseline gap-1 font-sans text-kpi-delta">
          <span className={cn("font-medium", positive ? "text-success" : "text-brand")}>{delta}</span>
          <span className="text-text-muted">vs yesterday</span>
        </div>
      </div>
    </div>
  );
}

/* ---------- BenefitCard ---------- */
export function BenefitCard({ title, body, className }: { title: string; body: string; className?: string }) {
  return (
    <article className={cn("relative flex flex-col gap-3 overflow-hidden rounded-section border border-border-light bg-card p-5 lg:h-55 lg:justify-between lg:gap-0 lg:p-6", className)}>
      <span aria-hidden="true" className="absolute -left-[1px] top-[18px] h-7 w-[3px] rounded-sm bg-primary lg:top-[22.5px] lg:h-9"></span>
      <h3 className="max-w-[224px] font-display text-display-5xs text-foreground">{title}</h3>
      <p className="font-sans text-body-sm text-text-muted-alt lg:text-body">{body}</p>
    </article>
  );
}

/* ---------- OutcomeChip ---------- */
export function OutcomeChip({ label, iconSrc, className }: { label: string; iconSrc: string; className?: string }) {
  return (
    <div className={cn("flex h-22 flex-1 items-center justify-center gap-3 overflow-clip rounded-section border border-border-medium bg-card p-4 lg:p-6", className)}>
      <p className="flex-1 font-sans text-body font-medium text-foreground">{label}</p>
      <img src={iconSrc} alt="" aria-hidden="true" className="size-8 shrink-0" width={32} height={32} />
    </div>
  );
}

/* ---------- ProblemCard ---------- */
export function ProblemCard({ title, description, iconSrc, diagramSrc }: { title: string; description: string; iconSrc: string; diagramSrc: string }) {
  return (
    <article className="relative flex h-90 flex-col overflow-clip rounded-section border border-border-medium bg-card lg:h-100">
      <header className="flex flex-col gap-3 px-5 pt-5 lg:px-8 lg:pt-8">
        <div className="flex items-start gap-2">
          <h3 className="flex-1 font-display text-display-3xs text-foreground text-balance">{title}</h3>
          <img src={iconSrc} alt="" aria-hidden="true" className="size-8 shrink-0" width={32} height={32} />
        </div>
        <p className="font-sans text-body text-text-muted-alt text-pretty">{description}</p>
      </header>
      <div className="relative flex-1 mt-3">
        <img src={diagramSrc} alt={`${title} — illustration`} className="absolute inset-0 size-full object-contain object-bottom" loading="lazy" decoding="async" />
      </div>
    </article>
  );
}

/* ---------- SectionHeader ---------- */
type SectionHeaderProps = {
  eyebrow?: string;
  dim?: string;
  emphasis?: string;
  parts?: { text: string; dim?: boolean }[];
  subtitle?: string;
  revealClass?: string;
  align?: "center" | "left";
  maxWidth?: string;
  headingLayout?: "block" | "inline";
  size?: "xl" | "lg" | "md";
  gap?: 5 | 6 | 8;
  heading?: ReactNode;
  children?: ReactNode;
};
export function SectionHeader({
  eyebrow, dim, emphasis, parts, subtitle, revealClass,
  align = "center", maxWidth = "max-w-[600px]", headingLayout = "block", size = "lg", gap = 6, heading, children,
}: SectionHeaderProps) {
  const headingSizeClass = {
    xl: "text-display-sm sm:text-display-sm md:text-display-md lg:text-display-lg",
    lg: "text-display-2sm sm:text-display-2sm md:text-display-md lg:text-display-lg",
    md: "text-display-2xs sm:text-display-xs lg:text-display-sm",
  }[size];
  const gapClass = { 5: "gap-5", 6: "gap-6", 8: "gap-8" }[gap];

  return (
    <header className={cn("mx-auto flex flex-col", gapClass, maxWidth, align === "center" ? "items-center text-center" : "items-start text-left", revealClass)}>
      {eyebrow && (
        <p className="relative font-sans text-eyebrow uppercase text-brand">
          {align === "left" && <span aria-hidden="true" className="absolute top-1/2 -left-3 h-6 w-0.5 -translate-y-1/2 rounded-xs bg-brand lg:-left-8"></span>}
          {eyebrow}
        </p>
      )}

      <h2 className={cn("font-display text-foreground text-balance", headingSizeClass)}>
        {heading ??
          (parts ? (
            parts.map((part, i) => (
              <span key={i} className={cn(headingLayout === "block" ? "block" : "inline", part.dim && "text-foreground/40")}>
                {part.text}
                {headingLayout === "inline" && i < parts.length - 1 ? " " : ""}
              </span>
            ))
          ) : (
            <>
              {dim && <span className={cn(headingLayout === "block" ? "block" : "inline", "text-foreground/40")} dangerouslySetInnerHTML={{ __html: dim }} />}
              {dim && emphasis && headingLayout === "inline" && " "}
              {emphasis && <span className={headingLayout === "block" ? "block" : "inline"} dangerouslySetInnerHTML={{ __html: emphasis }} />}
            </>
          ))}
      </h2>

      {subtitle && <p className="font-sans text-body-sm sm:text-body text-text-muted-alt text-pretty">{subtitle}</p>}
      {children}
    </header>
  );
}

/* ---------- SolutionCard ---------- */
export function SolutionCard({
  eyebrow, heading, body, eyebrowIcon: Icon, mockupSrc, className,
}: {
  eyebrow: string; heading: string; body: string;
  eyebrowIcon: LucideIcon;
  mockupSrc: string; slug: string; className?: string;
}) {
  return (
    <article className={cn("flex overflow-hidden rounded-section border border-border-medium bg-card flex-col lg:flex-row lg:items-stretch lg:h-91 shadow-solution-card", className)}>
      <div className="flex w-full shrink-0 flex-col gap-6 p-6 sm:p-8 lg:w-86 lg:gap-3 lg:justify-between lg:p-10">
        <div className="flex items-center gap-3">
          <div className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-[9px] text-white shadow-[0_1px_2px_rgba(0,0,0,0.08)] bg-gradient-brand">
            <Icon aria-hidden className="size-4.5" strokeWidth={1.8} />
          </div>
          <p className="font-sans text-eyebrow uppercase text-brand">{eyebrow}</p>
        </div>
        <div className="flex flex-col gap-3 lg:gap-4">
          <h3 className="font-display text-display-3xs text-foreground text-balance">{heading}</h3>
          <p className="font-sans text-body-sm text-text-muted-alt text-pretty">{body}</p>
        </div>
      </div>

      <div className="flex w-full flex-1 items-center justify-center overflow-hidden bg-surface-tint-2 p-1 rounded-cta border border-border-soft lg:m-2">
        <img src={mockupSrc} alt={`${heading} — widget preview`} className="block h-auto max-w-full w-full lg:w-auto lg:max-h-full" loading="lazy" decoding="async" />
      </div>

      <div className="hidden shrink-0 lg:flex lg:w-44 lg:items-center lg:justify-center">
        <div className="grid grid-cols-2 grid-rows-4">
          {[true, false, false, false, false, true, false, false].map((filled, i) => (
            <div key={i} className={cn("size-22 rounded-section border", filled ? "border-border-soft bg-surface-tint-2" : "border-border-softest")}></div>
          ))}
        </div>
      </div>
    </article>
  );
}

/* ---------- StatBlock ---------- */
export function StatBlock({ value, suffix = "", className, children }: { value: number; suffix?: string; className?: string; children?: ReactNode }) {
  const numRef = useRef<HTMLParagraphElement | null>(null);
  const finalFormatted = value.toLocaleString("en-US") + suffix;
  useCountUp(numRef, value, { duration: 2.2, suffix, format: (v) => Math.floor(v).toLocaleString("en-US") });
  return (
    <div className={cn("flex w-full flex-col gap-3 sm:flex-row sm:items-start sm:gap-6", className)}>
      <p
        ref={numRef}
        className="font-sans font-medium text-[32px] lg:text-[40px] leading-none tracking-[-0.96px] lg:tracking-[-1.2px] text-foreground whitespace-nowrap tabular-nums inline-block"
        style={{ minWidth: `${finalFormatted.length}ch` }}
      >
        {finalFormatted}
      </p>
      <div className="flex-1 font-sans text-body text-muted-foreground">{children}</div>
    </div>
  );
}

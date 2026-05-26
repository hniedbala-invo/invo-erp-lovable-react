import { useRef, useState, type ReactNode } from "react";
import { t } from "@/i18n";
import { cn } from "@/lib/utils";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { useSlideIndicator } from "@/hooks/use-gsap";

/* ============ IndustryTabs (hero) ============ */
function tabLabels(key: "catering" | "facility" | "transport") {
  return {
    label: t(`industries.tabs.${key}.label`),
    labelLines: [t(`industries.tabs.${key}.labelLines[0]`), t(`industries.tabs.${key}.labelLines[1]`)] as [string, string],
  };
}

const HERO_ITEMS = [
  { value: "catering-healthcare", ...tabLabels("catering"), iconKey: "catering", image: "/images/sections/hero-catering-healthcare.webp", imageAlt: "INVO ERP — Patient Meal Counts dashboard" },
  { value: "facility-management", ...tabLabels("facility"), iconKey: "facility", image: "/images/sections/hero-facility-management.webp", imageAlt: "INVO ERP — Facility Management dashboard" },
  { value: "medical-transport", ...tabLabels("transport"), iconKey: "transport", image: "/images/sections/hero-medical-transport.webp", imageAlt: "INVO ERP — Medical Transport dashboard" },
];

export function IndustryTabs() {
  const [active, setActive] = useState("catering-healthcare");
  const rowRef = useRef<HTMLDivElement | null>(null);
  const barStyle = useSlideIndicator(rowRef, active);

  return (
    <div className="mx-auto flex w-full flex-col items-center overflow-clip rounded-cta border border-border-medium bg-card lg:rounded-section lg:border-border-soft lg:pb-1.5">
      <Tabs value={active} onValueChange={setActive} className="flex w-full flex-col -ml-1 min-w-[calc(100%+5px)] sm:-ml-0 sm:min-w-full">
        <div className="flex w-full justify-center px-0 sm:px-8 lg:px-30">
          <div ref={rowRef} className="relative flex w-full">
            <span aria-hidden="true" className="pointer-events-none absolute bottom-0 z-10 h-0.5 rounded-t-[2px] bg-primary transition-[left,width,opacity] duration-500 ease-smooth will-change-[left,width]" style={barStyle}></span>
            <TabsList className="flex h-auto w-full items-stretch justify-stretch rounded-none bg-transparent p-0">
              <span aria-hidden="true" className="w-px self-stretch bg-border-soft"></span>
              {HERO_ITEMS.map((item) => (
                <div key={item.value} className="contents">
                  <TabsTrigger
                    value={item.value}
                    className="group flex min-w-px flex-1 cursor-pointer flex-col items-stretch rounded-none border-none bg-transparent p-0 transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=inactive]:hover:bg-surface-tint/40"
                  >
                    <span className="flex min-h-[65px] w-full flex-col items-center justify-center gap-0.5 px-2 py-2 sm:flex-row sm:gap-2 sm:px-8 sm:py-3">
                      <img src={`/images/icons/industry/${item.iconKey}-${item.value === active ? "active" : "inactive"}.svg`} alt="" aria-hidden="true" className="size-8 shrink-0" width={32} height={32} />
                      <span className="font-sans font-medium text-[11px] sm:text-sm leading-tight sm:leading-none tracking-[-0.33px] sm:tracking-[-0.42px] transition-colors text-center whitespace-nowrap group-data-[state=active]:text-foreground group-data-[state=inactive]:text-text-muted group-data-[state=inactive]:group-hover:text-foreground -mt-1">
                        <span className="block sm:hidden">{item.labelLines[0]}</span>
                        <span className="block sm:hidden">{item.labelLines[1]}</span>
                        <span className="hidden sm:inline">{item.label}</span>
                      </span>
                    </span>
                  </TabsTrigger>
                  <span aria-hidden="true" className="w-px self-stretch bg-border-soft"></span>
                </div>
              ))}
            </TabsList>
          </div>
        </div>

        {HERO_ITEMS.map((item) => (
          <TabsContent key={item.value} value={item.value} className="mt-0 w-full p-0 bg-surface-tint-2 sm:p-2 sm:bg-transparent">
            <div className="relative w-full overflow-clip rounded-card h-[328px] sm:h-auto sm:aspect-auto">
              <img src={item.image} alt={item.imageAlt} className="absolute inset-0 size-full object-cover object-left-top sm:relative sm:size-auto sm:object-contain sm:w-full" loading="lazy" decoding="async" />
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}

/* ============ IndustryTabsCompact ============ */
function compactLabels(key: "catering" | "facility" | "transport") {
  return {
    label: t(`industries.compactTabs.${key}.label`),
    labelLines: [t(`industries.compactTabs.${key}.labelLines[0]`), t(`industries.compactTabs.${key}.labelLines[1]`)] as [string, string],
  };
}
const COMPACT_ITEMS = [
  { value: "catering", ...compactLabels("catering") },
  { value: "facility", ...compactLabels("facility") },
  { value: "transport", ...compactLabels("transport") },
];

export function IndustryTabsCompact({ value, onValueChange }: { value: string; onValueChange: (v: string) => void }) {
  const listWrapperRef = useRef<HTMLDivElement | null>(null);
  const indicatorStyle = useSlideIndicator(listWrapperRef, value);

  return (
    <Tabs value={value} onValueChange={onValueChange} className="flex w-full max-w-full sm:inline-flex sm:w-auto">
      <div ref={listWrapperRef} className="relative flex w-full max-w-full sm:inline-flex sm:w-auto">
        <span aria-hidden="true" className="pointer-events-none absolute top-[4px] bottom-[4px] z-10 rounded-card bg-card shadow-[0_3.333px_5px_rgba(184,184,184,0.15)] transition-[left,width,opacity] duration-500 ease-smooth will-change-[left,width]" style={indicatorStyle}></span>
        <TabsList className="relative flex w-full h-auto items-stretch gap-1 rounded-section border border-border-medium bg-surface-tint-2 p-[3px] sm:inline-flex sm:w-auto sm:items-center">
          {COMPACT_ITEMS.map((item) => (
            <TabsTrigger
              key={item.value}
              value={item.value}
              className="group relative z-10 flex cursor-pointer flex-col items-start justify-between rounded-card border border-border-medium bg-transparent h-22 px-3 py-2 flex-1 min-w-px data-[state=active]:border-border-medium sm:flex-row sm:items-center sm:justify-center sm:h-auto sm:py-1.5 sm:gap-3 sm:px-2.5 sm:border-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
            >
              <img src={`/images/icons/industry/${item.value}-${item.value === value ? "active" : "inactive"}.svg`} alt="" aria-hidden="true" className="size-8 shrink-0 transition-opacity duration-300 ease-smooth" width={32} height={32} />
              <span className="font-sans text-body-2xs sm:text-body-sm font-medium text-left leading-tight sm:leading-none sm:whitespace-nowrap transition-colors duration-300 ease-smooth group-data-[state=active]:text-brand group-data-[state=inactive]:text-text-muted group-data-[state=inactive]:group-hover:text-brand">
                <span className="block sm:hidden">{item.labelLines[0]}</span>
                <span className="block sm:hidden">{item.labelLines[1]}</span>
                <span className="hidden sm:inline">{item.label}</span>
              </span>
            </TabsTrigger>
          ))}
        </TabsList>
      </div>
    </Tabs>
  );
}

/* ============ DataAccordion (custom render-prop) ============ */
export function DataAccordion<T extends { value: string }>({
  items, modelValue, onChange, variant = "classic", separatorBorder = false, itemClass, className, renderHeader, renderExpanded,
}: {
  items: T[];
  modelValue: string;
  onChange: (v: string) => void;
  variant?: "classic" | "replacing";
  separatorBorder?: boolean;
  itemClass?: (args: { item: T; isActive: boolean }) => string;
  className?: string;
  renderHeader: (args: { item: T; isActive: boolean }) => ReactNode;
  renderExpanded: (args: { item: T; isActive: boolean }) => ReactNode;
}) {
  return (
    <div className={cn("flex flex-col", className)}>
      {items.map((item) => {
        const isActive = item.value === modelValue;
        return (
          <button
            key={item.value}
            type="button"
            aria-pressed={isActive}
            aria-expanded={isActive}
            onClick={() => onChange(item.value)}
            className={cn(
              "group relative flex cursor-pointer flex-col items-stretch text-left",
              "transition-[background-color,border-color,box-shadow] duration-500 ease-smooth",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset",
              separatorBorder && "border-b border-border-medium last:border-b-0",
              itemClass ? itemClass({ item, isActive }) : "",
            )}
          >
            {variant === "classic" ? (
              renderHeader({ item, isActive })
            ) : (
              <span className={cn("grid transition-[grid-template-rows,opacity] duration-500 ease-smooth", isActive ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100")}>
                <span className="overflow-hidden">{renderHeader({ item, isActive })}</span>
              </span>
            )}
            <span className={cn("grid transition-[grid-template-rows,opacity] duration-500 ease-smooth", isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
              <span className="overflow-hidden">{renderExpanded({ item, isActive })}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

import { useEffect, useState } from "react";
import { Plus, Globe, ChevronDown, Check } from "lucide-react";
import { t } from "@/i18n";
import { cn } from "@/lib/utils";
import { AppLogo } from "@/components/atoms";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { useHeaderAutoHide, useStickyHeaderBg } from "@/hooks/use-gsap";

const HEADER_HEIGHT = 60;

const navLinks = [
  { label: t("nav.solution"), href: "#solution" },
  { label: t("nav.industries"), href: "#industries" },
  { label: t("nav.platform"), href: "#platform" },
  { label: t("nav.intelligence"), href: "#intelligence" },
  { label: t("nav.impact"), href: "#impact" },
];

function LangSwitcher() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Language: EN"
        className="group inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-border-medium bg-card pl-3 pr-2.5 font-sans text-body-sm font-medium text-foreground outline-none transition-[color,background-color,border-color,box-shadow] duration-300 ease-smooth hover:border-border-strong hover:text-brand data-[state=open]:border-border-strong data-[state=open]:bg-surface-tint-2 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
      >
        <Globe className="size-4 shrink-0 opacity-70 transition-opacity duration-300 ease-smooth group-hover:opacity-100 group-data-[state=open]:opacity-100" strokeWidth={1.8} />
        <span className="leading-none tabular-nums tracking-[0.02em]">EN</span>
        <ChevronDown className="size-3.5 shrink-0 opacity-50 transition-transform duration-300 ease-smooth group-data-[state=open]:rotate-180 group-data-[state=open]:opacity-80" strokeWidth={2} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[11rem]">
        <DropdownMenuItem className="flex items-center justify-between gap-3 bg-surface-tint-2">
          <span className="flex items-baseline gap-2">
            <span className="font-sans text-body-sm font-medium text-brand">English</span>
            <span className="font-sans text-body-2xs uppercase tracking-[0.06em] text-text-muted">en</span>
          </span>
          <Check className="size-4 shrink-0 text-brand" strokeWidth={2.25} />
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function AppHeader() {
  const { scrolled } = useStickyHeaderBg(80);
  const { hidden } = useHeaderAutoHide(HEADER_HEIGHT);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full will-change-transform transition-all duration-500 ease-smooth",
        hidden ? "-translate-y-full" : "translate-y-0",
        scrolled ? "bg-background/90 backdrop-blur-md" : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-15 max-w-landing items-center justify-between px-4 md:px-8 lg:px-15 border-border-medium border-b">
        <AppLogo />

        <nav aria-label={t("nav.ariaMain")} className="hidden lg:inline-flex items-center justify-center gap-px overflow-hidden rounded-lg bg-border-medium outline outline-1 -outline-offset-1 outline-border-medium">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="flex items-center justify-center bg-card px-4 py-2.5 rounded-lg font-sans text-body text-foreground transition-colors duration-300 ease-smooth hover:bg-surface-tint-2 hover:text-brand">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <LangSwitcher />
          <Button asChild variant="primary"><a href="#contact">{t("cta.bookDemo")}</a></Button>
        </div>

        <div className="lg:hidden flex items-center gap-0.5 rounded-xl bg-border-medium border border-border-medium p-0.5">
          <a href="#contact" className="inline-flex h-9 items-center justify-center rounded-lg bg-foreground px-4 font-sans text-sm font-bold leading-none tracking-[-0.42px] text-background shadow-cta-primary transition-shadow duration-300 ease-smooth hover:shadow-cta-primary-hover active:scale-[0.98]">
            {t("cta.bookDemo")}
          </a>
          <button
            type="button"
            aria-label={t("nav.ariaToggle")}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((o) => !o)}
            className="inline-flex h-9 items-center justify-center gap-1 rounded-lg bg-card pl-3 pr-1 font-sans text-sm font-medium leading-none tracking-[-0.42px] text-foreground transition-colors duration-300 ease-smooth hover:bg-surface-tint-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 cursor-pointer"
          >
            {t("nav.menu")}
            <Plus className={cn("size-6 transition-transform duration-500 ease-smooth", mobileOpen && "rotate-45")} strokeWidth={1.8} />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 top-15 z-40 lg:hidden" aria-label={t("nav.ariaMobile")}>
          <div className="drawer-enter relative flex h-full w-full flex-col bg-background border-t border-border-medium">
            <div className="drawer-panel flex flex-1 flex-col px-4 pt-2.5 pb-2.5">
              <div className="flex flex-col gap-px overflow-clip border border-border-medium bg-border-medium rounded-lg">
                {navLinks.map((link) => (
                  <a key={link.href} href={link.href} onClick={closeMobile} className="flex items-center bg-card p-4 font-sans text-body font-medium text-foreground transition-colors duration-300 ease-smooth hover:bg-surface-tint-2 hover:text-brand rounded-lg active:bg-surface-tint">
                    {link.label}
                  </a>
                ))}
              </div>
              <div className="mt-4 flex justify-start">
                <LangSwitcher />
              </div>
            </div>

            <div className="drawer-footer px-2 pb-2">
              <div className="flex items-end justify-between gap-3 rounded-cta border border-border-light bg-card p-3 drop-shadow-card-lift">
                <div className="flex flex-col items-start gap-6">
                  <img src="/images/logo/invo-glyph.svg" alt="" aria-hidden="true" className="size-6" />
                  <div className="flex flex-col items-start">
                    <p className="font-display text-[20px] leading-none tracking-[-0.6px] text-foreground whitespace-nowrap">{t("hero.footerCalloutTitle")}</p>
                    <span className="red-pill inline-flex items-center justify-center rounded-[7px] p-1">
                      <span className="font-display text-[20px] leading-none tracking-[-0.6px]">{t("hero.footerCalloutEmphasis")}</span>
                    </span>
                  </div>
                </div>
                <a href="#contact" onClick={closeMobile} className="inline-flex h-9 items-center justify-center rounded-lg bg-foreground px-4 font-sans text-sm font-bold leading-none tracking-[-0.42px] text-background shadow-cta-primary transition-shadow duration-300 ease-smooth hover:shadow-cta-primary-hover active:scale-[0.98]">
                  {t("cta.bookDemo")}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

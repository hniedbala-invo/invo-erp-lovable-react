import { useEffect, useState } from "react";
import { t } from "@/i18n";
import { AppLogo } from "@/components/atoms";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface NavCol {
  heading?: string;
  items: { label: string; href: string }[];
}

const navColumns: NavCol[] = [
  { heading: t("nav.footer.platform"), items: [{ label: t("nav.solution"), href: "#solution" }, { label: t("nav.industries"), href: "#industries" }] },
  { items: [{ label: t("nav.footer.system"), href: "#intelligence" }, { label: t("nav.footer.ourTeam"), href: "#team" }] },
  { items: [{ label: t("nav.footer.reportingIntelligence"), href: "#intelligence" }, { label: t("nav.footer.ourTeam"), href: "#team" }] },
  { heading: t("nav.footer.legal"), items: [{ label: t("nav.footer.terms"), href: "/terms" }, { label: t("nav.footer.privacy"), href: "/privacy" }] },
];

export function AppFooter({ className }: { className?: string }) {
  return (
    <footer className={cn("relative bg-background pt-6 pb-8 lg:pt-16", className)}>
      <div className="mx-auto w-full max-w-landing px-5 md:px-8 lg:px-12">
        <div className="flex items-center justify-between gap-3 lg:items-start lg:gap-0">
          <AppLogo />
          <nav aria-label={t("nav.ariaFooter")} className="hidden lg:grid lg:grid-cols-4 lg:gap-x-8 lg:gap-y-6">
            {navColumns.map((col, idx) => (
              <div key={idx} className="flex w-[117px] flex-col gap-2">
                {col.heading ? <p className="font-sans text-body-sm text-foreground">{col.heading}</p> : <div aria-hidden="true" className="h-[18px]"></div>}
                <ul className="flex flex-col gap-2">
                  {col.items.map((item) => (
                    <li key={item.label}>
                      <a href={item.href} className="font-sans text-body-sm text-text-muted-alt transition-colors hover:text-foreground">{item.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
          <Button asChild variant="secondary" className="self-center lg:self-start"><a href="#contact">{t("cta.contactUs")}</a></Button>
        </div>

        <nav aria-label={t("nav.ariaFooter")} className="mt-7 grid grid-cols-2 gap-x-3 gap-y-5 lg:hidden">
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <p className="font-sans text-body-sm font-medium text-foreground">{t("nav.footer.platform")}</p>
              <ul className="flex flex-col gap-2">
                <li><a href="#solution" className="font-sans text-body-sm text-text-muted-alt transition-colors hover:text-foreground">{t("nav.solution")}</a></li>
                <li><a href="#industries" className="font-sans text-body-sm text-text-muted-alt transition-colors hover:text-foreground">{t("nav.industries")}</a></li>
              </ul>
            </div>
            <div className="flex flex-col gap-2">
              <p className="font-sans text-body-sm font-medium text-foreground">{t("nav.footer.system")}</p>
              <ul className="flex flex-col gap-2">
                <li><a href="#team" className="font-sans text-body-sm text-text-muted-alt transition-colors hover:text-foreground">{t("nav.footer.ourTeam")}</a></li>
                <li><a href="#intelligence" className="font-sans text-body-sm text-text-muted-alt transition-colors hover:text-foreground">{t("nav.footer.reportingIntelligence")}</a></li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <p className="font-sans text-body-sm font-medium text-foreground">{t("nav.footer.legal")}</p>
            <ul className="flex flex-col gap-2">
              <li><a href="/terms" className="font-sans text-body-sm text-text-muted-alt transition-colors hover:text-foreground">{t("nav.footer.terms")}</a></li>
              <li><a href="/privacy" className="font-sans text-body-sm text-text-muted-alt transition-colors hover:text-foreground">{t("nav.footer.privacy")}</a></li>
            </ul>
          </div>
        </nav>

        <p className="mt-6 font-sans text-body-sm text-text-muted-alt lg:mt-12">{t("nav.footer.copyright")}</p>
      </div>
    </footer>
  );
}

/* ---------- MobileStickyCta ---------- */
export function MobileStickyCta() {
  const [scrolledInRange, setScrolledInRange] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const HERO_OFFSET = 400;
  const FOOTER_OFFSET = 800;
  const visible = scrolledInRange && !menuOpen;

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrolledInRange(scrollY > HERO_OFFSET && scrollY < maxScroll - FOOTER_OFFSET);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const syncMenu = () => setMenuOpen(document.body.style.overflow === "hidden");
    syncMenu();
    const observer = new MutationObserver(syncMenu);
    observer.observe(document.body, { attributes: true, attributeFilter: ["style"] });
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="sticky-cta-enter fixed inset-x-0 bottom-0 z-40 px-4 pb-4 pt-3 md:hidden pointer-events-none">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -top-12 z-0 bg-gradient-sticky-fade"></div>
      <Button asChild variant="primary" className="pointer-events-auto relative z-10 h-13 w-full text-base font-medium shadow-[0_8px_24px_-6px_rgba(232,38,27,0.35)] active:scale-[0.98] transition-transform duration-150 ease-smooth">
        <a href="#contact">{t("cta.bookDemo")}</a>
      </Button>
    </div>
  );
}

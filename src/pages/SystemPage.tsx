import { useEffect, useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Inbox, Info, Mail, Plus, Search, Settings, User } from "lucide-react";
import { SystemGate } from "@/components/SystemGate";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { IconButton } from "@/components/ui/icon-button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@/components/ui/tooltip";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogClose } from "@/components/ui/dialog";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter, SheetClose } from "@/components/ui/sheet";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectGroup, SelectLabel, SelectItem } from "@/components/ui/select";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel";
import { toast } from "@/components/ui/sonner";
import { EyebrowPill, AppLogo } from "@/components/atoms";
import { SectionHeader, StatBlock, HeroMetricCard, BenefitCard, OutcomeChip, ProblemCard, SolutionCard } from "@/components/molecules";
import { IndustryTabs, IndustryTabsCompact, DataAccordion } from "@/components/tabs-organisms";

/* ---------- data ---------- */
const colorGroups = [
  { name: "Brand", tokens: [
    { name: "primary", value: "#e8261b", tw: "bg-primary" },
    { name: "primary-foreground", value: "#ffffff", tw: "bg-primary-foreground border" },
    { name: "brand", value: "#e8261b", tw: "bg-brand" },
    { name: "brand-coral", value: "#ff8780", tw: "bg-brand-coral" },
    { name: "brand-pill-from", value: "#ffefee", tw: "bg-brand-pill-from" },
    { name: "brand-pill-mid", value: "#fff1f1", tw: "bg-brand-pill-mid" },
    { name: "brand-bg-light", value: "#fff0ef", tw: "bg-brand-bg-light" },
  ] },
  { name: "Semantic", tokens: [
    { name: "background", value: "#ffffff", tw: "bg-background border" },
    { name: "foreground", value: "#000000", tw: "bg-foreground" },
    { name: "card", value: "#ffffff", tw: "bg-card border" },
    { name: "popover", value: "#ffffff", tw: "bg-popover border" },
    { name: "secondary", value: "#f9f8f7", tw: "bg-secondary" },
    { name: "muted", value: "#ecebeb", tw: "bg-muted" },
    { name: "accent", value: "#f5f5f5", tw: "bg-accent" },
    { name: "destructive", value: "#ef4444", tw: "bg-destructive" },
    { name: "input", value: "#ecebeb", tw: "bg-input" },
    { name: "ring", value: "#e8261b", tw: "bg-ring" },
    { name: "border", value: "#ecebeb", tw: "bg-border" },
  ] },
  { name: "Text", tokens: [
    { name: "text", value: "#000000", tw: "bg-text" },
    { name: "text-muted", value: "#8a8a8a", tw: "bg-text-muted" },
    { name: "text-muted-alt", value: "#848484", tw: "bg-text-muted-alt" },
  ] },
  { name: "Surface", tokens: [
    { name: "bg", value: "#ffffff", tw: "bg-bg border" },
    { name: "surface-tint", value: "#fbfaf9", tw: "bg-surface-tint" },
    { name: "surface-tint-2", value: "#f9f8f7", tw: "bg-surface-tint-2" },
  ] },
  { name: "Borders (light → strong)", tokens: [
    { name: "border-softest", value: "#f1f1f1", tw: "bg-border-softest" },
    { name: "border-soft", value: "#eeeeee", tw: "bg-border-soft" },
    { name: "border-light", value: "#ecebeb", tw: "bg-border-light" },
    { name: "border-medium", value: "#f0eded", tw: "bg-border-medium" },
    { name: "border-strong", value: "#e2e2e2", tw: "bg-border-strong" },
    { name: "border-placeholder", value: "#cecece", tw: "bg-border-placeholder" },
  ] },
  { name: "State", tokens: [{ name: "success", value: "#169220", tw: "bg-success" }] },
];

const displayScale = [
  { name: "text-display-2xs", size: "28px", tracking: "-1.2px", sample: "Display 2xs" },
  { name: "text-display-xs", size: "32px", tracking: "-1.44px", sample: "Display xs" },
  { name: "text-display-sm", size: "40px", tracking: "-1.44px", sample: "Display sm" },
  { name: "text-display-md", size: "44px", tracking: "-1.44px", sample: "Display md" },
  { name: "text-display-lg", size: "48px", tracking: "-1.44px", sample: "Display lg" },
];

const shadowSamples = [
  { name: "shadow-cta-primary", class: "bg-foreground text-primary-foreground shadow-cta-primary" },
  { name: "shadow-cta-primary-hover", class: "bg-foreground text-primary-foreground shadow-cta-primary-hover" },
  { name: "shadow-card-outer", class: "bg-card border border-border-light shadow-card-outer" },
  { name: "drop-shadow card", class: "bg-card border border-border-light drop-shadow-card-lift" },
  { name: "red bloom hover", class: "bg-card border border-border-light drop-shadow-[0_8px_24px_-8px_rgba(232,38,27,0.25)]" },
];

const radii = [
  { name: "rounded-md (--radius)", value: "12px", cls: "rounded-md" },
  { name: "rounded-cta", value: "12px", cls: "rounded-cta" },
  { name: "rounded-card", value: "16px", cls: "rounded-card" },
  { name: "rounded-section", value: "20px", cls: "rounded-section" },
];

const iconGroups = [
  { name: "Module", description: "PlatformModules + IndustryTabs — duotone glyph, active = brand red, inactive = neutral.", icons: ["catering-active", "catering-inactive", "crm-active", "crm-inactive", "facility-active", "facility-inactive", "mes-active", "mes-inactive", "procurement-active", "procurement-inactive", "tender-active", "tender-inactive", "transport-active", "transport-inactive"].map((n) => ({ name: n, path: `/images/icons/module/${n}.svg` })) },
  { name: "Industry", description: "IndustryTabs / IndustriesSection — large glyph (active/inactive) + tile variant (square).", icons: ["catering-active", "catering-inactive", "catering-tile", "facility-active", "facility-inactive", "facility-tile", "transport-active", "transport-inactive", "transport-tile"].map((n) => ({ name: n, path: `/images/icons/industry/${n}.svg` })) },
  { name: "Metric", description: "HeroMetricCard glyphs — single-color, 24px viewBox.", icons: ["diet-accuracy", "meals-today", "on-time-delivery"].map((n) => ({ name: n, path: `/images/icons/metric/${n}.svg` })) },
  { name: "Problem", description: "ProblemSection cards — schematic illustration glyphs, 1 per card.", icons: ["chevron", "manual-planning", "reactive-decisions", "scattered-intake", "siloed-data", "zero-visibility"].map((n) => ({ name: n, path: `/images/icons/problem/${n}.svg` })) },
  { name: "Outcome", description: "OutcomesSection chips — small status-style icons.", icons: ["contracts-profitable", "cost-leaks", "outcome-warning", "performance"].map((n) => ({ name: n, path: `/images/icons/outcome/${n}.svg` })) },
];

const daDemoItems = [
  { value: "overview", label: "Overview", body: "Real-time dashboards aggregating across all operations." },
  { value: "orders", label: "Orders", body: "Track every order from intake to delivery in one place." },
  { value: "production", label: "Production", body: "Live production execution + shop-floor data." },
  { value: "costs", label: "Cost & margin", body: "Live margin per contract; catch drift before invoice." },
];
const comboboxFruits = ["Apple", "Banana", "Blueberry", "Grapes", "Pineapple", "Strawberry"];
const benefitSample = { title: "Defend contract margins as costs shift", body: "Monitor real cost-per-meal against contracted rates." };
const solutionSample = { slug: "demand", eyebrow: "Demand", heading: "Every contract, every order, in one place.", body: "Contracts, orders, diets, and SLAs — all in one structured layer.", eyebrowIcon: Inbox };

/* zod schema 1:1 with original */
const formSchema = z.object({
  username: z.string().min(2, "Min 2 znaki").max(30, "Max 30 znaków"),
  email: z.string().email("Nieprawidłowy email"),
  bio: z.string().max(140, "Max 140 znaków").optional().or(z.literal("")),
});
type FormValues = z.infer<typeof formSchema>;

function Demo({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <code className="font-mono text-xs text-text-muted-alt">{label}</code>
      {children}
    </div>
  );
}

const SystemPage = () => {
  const [unlocked, setUnlocked] = useState(false);

  const [tabsValue, setTabsValue] = useState("overview");
  const [industryCompactValue, setIndustryCompactValue] = useState("catering");
  const [daClassicValue, setDaClassicValue] = useState("overview");
  const [daReplacingValue, setDaReplacingValue] = useState("orders");
  const [comboQuery, setComboQuery] = useState("");
  const [comboValue, setComboValue] = useState("");
  const [comboOpen, setComboOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState<FormValues | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { username: "", email: "", bio: "" },
    mode: "onSubmit",
  });

  useEffect(() => {
    document.title = "INVO ERP — Design System";
  }, []);

  if (!unlocked) return <SystemGate onUnlock={() => setUnlocked(true)} />;

  const filteredFruits = comboQuery
    ? comboboxFruits.filter((f) => f.toLowerCase().includes(comboQuery.toLowerCase()))
    : comboboxFruits;

  const onSubmit = (values: FormValues) => setFormSubmitted(values);

  return (
    <TooltipProvider delayDuration={200}>
      <div className="min-h-dvh bg-background">
        <header className="sticky top-0 z-50 border-b border-border-light bg-background/90 backdrop-blur">
          <div className="mx-auto flex h-14 w-full max-w-[1200px] items-center justify-between px-4">
            <div className="flex items-center gap-3">
              <img src="/images/logo/invo-glyph.svg" alt="" className="size-6" />
              <span className="font-display text-base leading-none">Design System</span>
            </div>
            <nav className="flex items-center gap-4 font-sans text-sm text-text-muted-alt">
              <a href="#colors" className="hover:text-foreground">Colors</a>
              <a href="#typography" className="hover:text-foreground">Type</a>
              <a href="#shadows" className="hover:text-foreground">Shadows</a>
              <a href="#icons" className="hover:text-foreground">Icons</a>
              <a href="#radii" className="hover:text-foreground">Radii</a>
              <a href="#components" className="hover:text-foreground">Components</a>
            </nav>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1200px] px-4 py-12">
          <section className="mb-16 flex flex-col gap-3">
            <p className="font-sans text-eyebrow uppercase text-brand">Reference</p>
            <h1 className="font-display text-display-lg">INVO ERP Design System</h1>
            <p className="max-w-[640px] font-sans text-base leading-[1.4] text-text-muted-alt">
              Visual library of <strong className="text-foreground">74 design tokens</strong> and{" "}
              <strong className="text-foreground">30+ reusable components</strong>. Single source of truth lives in{" "}
              <code className="rounded bg-muted px-1.5 py-0.5 text-xs">src/index.css</code> and{" "}
              <code className="rounded bg-muted px-1.5 py-0.5 text-xs">tailwind.config.ts</code>.
            </p>
          </section>

          {/* Colors */}
          <section id="colors" className="mb-16 scroll-mt-20">
            <h2 className="mb-6 font-display text-display-sm">Colors</h2>
            <div className="flex flex-col gap-10">
              {colorGroups.map((group) => (
                <div key={group.name} className="flex flex-col gap-4">
                  <h3 className="font-sans text-xs font-medium uppercase tracking-[0.56px] text-brand">{group.name}</h3>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                    {group.tokens.map((tk) => (
                      <div key={tk.name} className="flex flex-col gap-2 rounded-card border border-border-light bg-card p-3">
                        <div className={`h-16 w-full rounded-md ${tk.tw}`}></div>
                        <div className="flex flex-col gap-0.5">
                          <code className="font-mono text-xs font-medium text-foreground">{tk.name}</code>
                          <code className="font-mono text-xs text-text-muted-alt">{tk.value}</code>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Typography */}
          <section id="typography" className="mb-16 scroll-mt-20">
            <h2 className="mb-6 font-display text-display-sm">Typography</h2>
            <div className="flex flex-col gap-8">
              <div>
                <h3 className="mb-3 font-sans text-xs font-medium uppercase tracking-[0.56px] text-brand">Font families</h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="flex flex-col gap-2 rounded-card border border-border-light bg-card p-4">
                    <code className="font-mono text-xs text-text-muted-alt">font-display</code>
                    <p className="font-display text-2xl leading-none">STK Bureau Serif</p>
                    <p className="font-sans text-xs text-text-muted">Headings, big numbers, branded marks</p>
                  </div>
                  <div className="flex flex-col gap-2 rounded-card border border-border-light bg-card p-4">
                    <code className="font-mono text-xs text-text-muted-alt">font-sans</code>
                    <p className="font-sans text-2xl leading-none">Satoshi</p>
                    <p className="font-sans text-xs text-text-muted">Body, UI, eyebrows</p>
                  </div>
                  <div className="flex flex-col gap-2 rounded-card border border-border-light bg-card p-4">
                    <code className="font-mono text-xs text-text-muted-alt">font-mockup</code>
                    <p className="font-mockup text-2xl leading-none">Inter</p>
                    <p className="font-sans text-xs text-text-muted">Dashboard mockup typography</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="mb-3 font-sans text-xs font-medium uppercase tracking-[0.56px] text-brand">Display scale</h3>
                <div className="flex flex-col gap-3 rounded-card border border-border-light bg-card p-6">
                  {displayScale.map((s) => (
                    <div key={s.name} className="flex items-baseline justify-between gap-4 border-b border-border-soft pb-3 last:border-b-0 last:pb-0">
                      <p className={`font-display ${s.name}`}>{s.sample}</p>
                      <code className="font-mono text-xs text-text-muted-alt">{s.name} · {s.size} · {s.tracking}</code>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="mb-3 font-sans text-xs font-medium uppercase tracking-[0.56px] text-brand">Eyebrow & body</h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="flex flex-col gap-2 rounded-card border border-border-light bg-card p-4">
                    <p className="font-sans text-eyebrow uppercase text-brand">Eyebrow label</p>
                    <code className="font-mono text-xs text-text-muted-alt">text-eyebrow text-brand uppercase</code>
                  </div>
                  <div className="flex flex-col gap-2 rounded-card border border-border-light bg-card p-4">
                    <p className="font-sans text-base leading-[1.3] tracking-[-0.16px] text-text-muted-alt">Body copy default. Lorem ipsum dolor sit amet.</p>
                    <code className="font-mono text-xs text-text-muted-alt">font-sans text-base text-text-muted-alt</code>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Shadows */}
          <section id="shadows" className="mb-16 scroll-mt-20">
            <h2 className="mb-6 font-display text-display-sm">Shadows</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {shadowSamples.map((s) => (
                <div key={s.name} className="flex flex-col gap-3">
                  <div className={`h-24 rounded-card ${s.class}`}></div>
                  <code className="font-mono text-xs text-text-muted-alt">{s.name}</code>
                </div>
              ))}
            </div>
          </section>

          {/* Easings */}
          <section id="easings" className="mb-16 scroll-mt-20">
            <h2 className="mb-6 font-display text-display-sm">Easings</h2>
            <div className="rounded-card border border-border-light bg-card p-6">
              <p className="font-display text-2xl leading-none">ease-smooth</p>
              <code className="mt-2 block font-mono text-xs text-text-muted-alt">cubic-bezier(0.16, 1, 0.3, 1) · expo-out</code>
              <p className="mt-3 font-sans text-sm text-text-muted-alt">
                Universal UI transition curve. Pair with <code className="rounded bg-muted px-1 text-xs">duration-500</code> as the default. Hover the box below.
              </p>
              <div className="mt-4">
                <button type="button" className="rounded-cta border border-border-medium bg-card px-4 py-2 font-sans text-sm transition-all duration-500 ease-smooth hover:-translate-y-1 hover:border-brand/40 hover:shadow-cta-secondary-hover">
                  Hover me — 500ms ease-smooth
                </button>
              </div>
            </div>
          </section>

          {/* Icons */}
          <section id="icons" className="mb-16 scroll-mt-20">
            <h2 className="mb-2 font-display text-display-sm">Icons</h2>
            <p className="mb-6 font-sans text-sm text-text-muted-alt">
              Local SVG library in <code className="rounded bg-muted px-1.5 py-0.5 text-xs">public/images/icons/</code>. Single source of truth for landing brand iconography.
            </p>
            <div className="flex flex-col gap-8">
              {iconGroups.map((group) => (
                <div key={group.name} className="flex flex-col gap-3">
                  <div className="flex flex-col gap-1">
                    <h3 className="font-sans text-eyebrow uppercase text-brand">{group.name}</h3>
                    <p className="font-sans text-xs text-text-muted-alt">{group.description}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
                    {group.icons.map((icon) => (
                      <div key={icon.path} className="flex flex-col items-center gap-2 rounded-card border border-border-light bg-card p-4">
                        <div className={cn("flex h-16 w-full items-center justify-center rounded-md", icon.name.endsWith("-tile") && "bg-brand")}>
                          <img src={icon.path} alt={icon.name} className="max-h-12 max-w-12" />
                        </div>
                        <code className="break-all text-center font-mono text-[10px] leading-tight text-text-muted-alt">{icon.name}</code>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Radii */}
          <section id="radii" className="mb-16 scroll-mt-20">
            <h2 className="mb-6 font-display text-display-sm">Radii</h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {radii.map((r) => (
                <div key={r.name} className="flex flex-col gap-2">
                  <div className={`h-20 border border-border-light bg-surface-tint-2 ${r.cls}`}></div>
                  <code className="font-mono text-xs text-text-muted-alt">{r.name} · {r.value}</code>
                </div>
              ))}
            </div>
          </section>

          {/* Components */}
          <section id="components" className="mb-16 scroll-mt-20">
            <h2 className="mb-6 font-display text-display-sm">Components</h2>

            <div className="mb-10">
              <h3 className="mb-3 font-sans text-eyebrow uppercase text-brand">UI primitives</h3>
              <div className="flex flex-col gap-6 rounded-card border border-border-light bg-card p-6">
                <Demo label="Button (variants)">
                  <div className="flex flex-wrap items-center gap-3">
                    <Button>Primary</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="link">Link variant</Button>
                    <Button asChild variant="primary"><a href="#">As link</a></Button>
                  </div>
                </Demo>

                <Demo label="IconButton">
                  <div className="flex flex-wrap items-center gap-3">
                    <IconButton variant="default" buttonSize="sm"><Search /></IconButton>
                    <IconButton variant="default"><Settings /></IconButton>
                    <IconButton variant="default" buttonSize="lg"><Plus /></IconButton>
                    <IconButton variant="ghost"><Info /></IconButton>
                    <IconButton variant="primary"><Plus /></IconButton>
                  </div>
                </Demo>

                <Demo label="Badge">
                  <div className="flex flex-wrap items-center gap-3">
                    <Badge variant="brand">brand</Badge>
                    <Badge variant="secondary">secondary</Badge>
                    <Badge variant="outline">outline</Badge>
                  </div>
                </Demo>

                <Demo label="Input (sizes via className)">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <Input placeholder="default md" />
                    <Input placeholder="filled" className="bg-surface-tint-2 border-transparent" />
                    <Input placeholder="lg size" className="h-12" />
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <Input placeholder="sm size" className="h-9 text-sm" />
                    <Input placeholder="disabled" disabled />
                    <Input placeholder="bound value" />
                  </div>
                </Demo>

                <Demo label="Switch">
                  <div className="flex flex-wrap items-center gap-6">
                    <label className="flex items-center gap-2 font-sans text-sm cursor-pointer"><Switch defaultChecked /> on</label>
                    <label className="flex items-center gap-2 font-sans text-sm cursor-pointer"><Switch /> off</label>
                    <label className="flex items-center gap-2 font-sans text-sm text-text-muted-alt cursor-not-allowed"><Switch disabled /> disabled</label>
                  </div>
                </Demo>

                <Demo label="Tooltip (hover → 200ms delay)">
                  <div className="flex flex-wrap items-center gap-3">
                    <Tooltip><TooltipTrigger asChild><IconButton variant="default"><Info /></IconButton></TooltipTrigger><TooltipContent side="top">Tooltip on top</TooltipContent></Tooltip>
                    <Tooltip><TooltipTrigger asChild><Button variant="secondary">Hover right →</Button></TooltipTrigger><TooltipContent side="right">Tooltip on right</TooltipContent></Tooltip>
                    <Tooltip><TooltipTrigger asChild><Button variant="ghost">↓ Bottom</Button></TooltipTrigger><TooltipContent side="bottom">Bottom aligned</TooltipContent></Tooltip>
                    <Tooltip><TooltipTrigger asChild><Badge variant="outline">long copy</Badge></TooltipTrigger><TooltipContent>Tooltip with longer description text that wraps</TooltipContent></Tooltip>
                  </div>
                </Demo>

                <Demo label="Dialog (modal)">
                  <div>
                    <Dialog>
                      <DialogTrigger asChild><Button>Open dialog</Button></DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Confirm change</DialogTitle>
                          <DialogDescription>This is a Dialog primitive built on Radix DialogRoot + Portal + Overlay + Content.</DialogDescription>
                        </DialogHeader>
                        <div className="mt-2 flex justify-end gap-3">
                          <DialogClose asChild><Button variant="secondary">Cancel</Button></DialogClose>
                          <DialogClose asChild><Button>Confirm</Button></DialogClose>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </Demo>

                <Demo label="Card">
                  <Card className="p-4">
                    <p className="font-display text-lg leading-none">Card primitive</p>
                    <p className="mt-2 font-sans text-sm text-text-muted-alt">Default card surface.</p>
                  </Card>
                </Demo>

                <Demo label="Avatar (image + fallback)">
                  <div className="flex flex-wrap items-center gap-3">
                    <Avatar><AvatarImage src="https://i.pravatar.cc/80?img=12" alt="User" /><AvatarFallback>KR</AvatarFallback></Avatar>
                    <Avatar><AvatarImage src="https://broken.invalid/x.jpg" alt="Broken" /><AvatarFallback className="bg-brand text-primary-foreground">AB</AvatarFallback></Avatar>
                    <Avatar><AvatarFallback><User className="size-4" /></AvatarFallback></Avatar>
                  </div>
                </Demo>

                <Demo label="Checkbox">
                  <div className="flex flex-wrap items-center gap-6">
                    <label className="flex cursor-pointer items-center gap-2 font-sans text-sm"><Checkbox defaultChecked /> accepted</label>
                    <label className="flex cursor-pointer items-center gap-2 font-sans text-sm"><Checkbox /> unchecked</label>
                    <label className="flex cursor-not-allowed items-center gap-2 font-sans text-sm text-text-muted-alt"><Checkbox disabled /> disabled</label>
                  </div>
                </Demo>

                <Demo label="RadioGroup">
                  <RadioGroup defaultValue="option-1" className="flex flex-row flex-wrap gap-6">
                    <label className="flex cursor-pointer items-center gap-2 font-sans text-sm"><RadioGroupItem value="option-1" /> Option 1</label>
                    <label className="flex cursor-pointer items-center gap-2 font-sans text-sm"><RadioGroupItem value="option-2" /> Option 2</label>
                    <label className="flex cursor-pointer items-center gap-2 font-sans text-sm"><RadioGroupItem value="option-3" /> Option 3</label>
                  </RadioGroup>
                </Demo>

                <Demo label="Select">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Select>
                      <SelectTrigger><SelectValue placeholder="Choose an industry" /></SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectLabel>Service ops</SelectLabel>
                          <SelectItem value="catering">Healthcare catering</SelectItem>
                          <SelectItem value="facility">Facility management</SelectItem>
                          <SelectItem value="transport">Medical transport</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </div>
                </Demo>

                <Demo label="Combobox (searchable — cmdk-style via Popover + Input)">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Popover open={comboOpen} onOpenChange={setComboOpen}>
                      <PopoverTrigger asChild>
                        <button type="button" className="flex h-11 w-full items-center justify-between rounded-cta border border-input bg-card px-4 font-sans text-base text-foreground hover:border-border-strong">
                          <span className={cn(!comboValue && "text-text-muted-alt")}>{comboValue || "Pick a fruit…"}</span>
                        </button>
                      </PopoverTrigger>
                      <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0">
                        <div className="p-2">
                          <Input value={comboQuery} onChange={(e) => setComboQuery(e.target.value)} placeholder="Search…" className="h-9 text-sm" autoFocus />
                        </div>
                        <div className="max-h-52 overflow-y-auto p-1">
                          {filteredFruits.length === 0 ? (
                            <p className="px-3 py-2 font-sans text-sm text-text-muted-alt">No fruit found.</p>
                          ) : (
                            filteredFruits.map((fruit) => (
                              <button key={fruit} type="button" onClick={() => { setComboValue(fruit); setComboQuery(fruit); setComboOpen(false); }} className={cn("flex w-full items-center rounded-cta px-3 py-2 text-left font-sans text-sm transition-colors hover:bg-surface-tint-2", comboValue === fruit ? "text-brand" : "text-foreground")}>
                                {fruit}
                              </button>
                            ))
                          )}
                        </div>
                      </PopoverContent>
                    </Popover>
                    <p className="self-center font-sans text-xs text-text-muted-alt">Selected: <code className="rounded bg-muted px-1">{comboValue || "—"}</code></p>
                  </div>
                </Demo>

                <Demo label="Popover">
                  <div>
                    <Popover>
                      <PopoverTrigger asChild><Button variant="secondary">Open popover</Button></PopoverTrigger>
                      <PopoverContent>
                        <div className="flex flex-col gap-2">
                          <p className="font-display text-base leading-none">Dimensions</p>
                          <p className="font-sans text-sm text-text-muted-alt">Set width and height for the layer.</p>
                          <div className="mt-2 grid grid-cols-3 items-center gap-2">
                            <label className="font-sans text-sm">Width</label>
                            <Input className="col-span-2 h-9 text-sm" defaultValue="100%" />
                            <label className="font-sans text-sm">Height</label>
                            <Input className="col-span-2 h-9 text-sm" defaultValue="25px" />
                          </div>
                        </div>
                      </PopoverContent>
                    </Popover>
                  </div>
                </Demo>

                <Demo label="Sheet (side drawer)">
                  <div>
                    <Sheet>
                      <SheetTrigger asChild><Button variant="secondary">Open sheet</Button></SheetTrigger>
                      <SheetContent side="right">
                        <SheetHeader>
                          <SheetTitle>Edit profile</SheetTitle>
                          <SheetDescription>Sheet primitive — side drawer based on Radix Dialog with positioning variants.</SheetDescription>
                        </SheetHeader>
                        <div className="mt-4 flex flex-col gap-3">
                          <Input defaultValue="Jan Kowalski" placeholder="Name" />
                          <Input defaultValue="jan@invo.tech" placeholder="Email" />
                        </div>
                        <SheetFooter className="mt-4">
                          <SheetClose asChild><Button variant="secondary">Cancel</Button></SheetClose>
                          <SheetClose asChild><Button>Save</Button></SheetClose>
                        </SheetFooter>
                      </SheetContent>
                    </Sheet>
                  </div>
                </Demo>

                <Demo label="Accordion (collapsible)">
                  <Accordion type="single" collapsible defaultValue="item-1" className="w-full max-w-md">
                    <AccordionItem value="item-1"><AccordionTrigger>Is it accessible?</AccordionTrigger><AccordionContent>Yes. Built on Radix Accordion with proper aria attributes.</AccordionContent></AccordionItem>
                    <AccordionItem value="item-2"><AccordionTrigger>Is it styled?</AccordionTrigger><AccordionContent>Yes. Tailwind utilities matched to INVO DS tokens.</AccordionContent></AccordionItem>
                    <AccordionItem value="item-3"><AccordionTrigger>Is it animated?</AccordionTrigger><AccordionContent>By default, yes. Disable via reduced-motion preference.</AccordionContent></AccordionItem>
                  </Accordion>
                </Demo>

                <Demo label="Tabs (Radix primitive)">
                  <Tabs value={tabsValue} onValueChange={setTabsValue} className="w-full max-w-lg">
                    <TabsList className="inline-flex items-center gap-1 rounded-cta border border-border-medium bg-surface-tint-2 p-1">
                      <TabsTrigger value="overview" className="rounded-cta px-4 py-2 font-sans text-sm font-medium text-text-muted-alt transition-colors cursor-pointer data-[state=active]:bg-card data-[state=active]:text-brand data-[state=active]:shadow-sm">Overview</TabsTrigger>
                      <TabsTrigger value="usage" className="rounded-cta px-4 py-2 font-sans text-sm font-medium text-text-muted-alt transition-colors cursor-pointer data-[state=active]:bg-card data-[state=active]:text-brand data-[state=active]:shadow-sm">Usage</TabsTrigger>
                      <TabsTrigger value="changelog" className="rounded-cta px-4 py-2 font-sans text-sm font-medium text-text-muted-alt transition-colors cursor-pointer data-[state=active]:bg-card data-[state=active]:text-brand data-[state=active]:shadow-sm">Changelog</TabsTrigger>
                    </TabsList>
                    <TabsContent value="overview" className="mt-3"><p className="font-sans text-sm text-text-muted-alt">Base Radix Tabs primitive. Use for in-page section switchers.</p></TabsContent>
                    <TabsContent value="usage" className="mt-3"><p className="font-sans text-sm text-text-muted-alt">value on root, value-strings on triggers + content.</p></TabsContent>
                    <TabsContent value="changelog" className="mt-3"><p className="font-sans text-sm text-text-muted-alt">Styled to match Input/Button design system tokens.</p></TabsContent>
                  </Tabs>
                </Demo>

                <Demo label="DropdownMenu">
                  <div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild><Button variant="secondary"><Settings className="size-4" />Settings</Button></DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuLabel>My account</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>Profile</DropdownMenuItem>
                        <DropdownMenuItem>Billing</DropdownMenuItem>
                        <DropdownMenuItem>Team</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive">Sign out</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </Demo>

                <Demo label="Alert">
                  <div className="flex max-w-lg flex-col gap-3">
                    <Alert><Info className="size-4" /><AlertTitle>Heads up!</AlertTitle><AlertDescription>Default alert — use for informational notices.</AlertDescription></Alert>
                    <Alert variant="destructive"><Info className="size-4" /><AlertTitle>Validation failed</AlertTitle><AlertDescription>Destructive variant — error/blocker context.</AlertDescription></Alert>
                  </div>
                </Demo>

                <Demo label="Textarea">
                  <div className="grid max-w-lg grid-cols-1 gap-3 sm:grid-cols-2">
                    <Textarea placeholder="Tell us more…" rows={3} />
                    <Textarea defaultValue="Pre-filled multi-line content" rows={3} />
                  </div>
                </Demo>

                <Demo label="Label (standalone)">
                  <div className="flex items-center gap-2">
                    <Checkbox id="terms" />
                    <Label htmlFor="terms">Accept terms and conditions</Label>
                  </div>
                </Demo>

                <Demo label="Separator">
                  <div className="max-w-lg">
                    <p className="font-sans text-sm text-foreground">Section one</p>
                    <Separator className="my-3" />
                    <p className="font-sans text-sm text-foreground">Section two</p>
                    <div className="mt-4 flex h-5 items-center gap-3 text-sm">
                      <span>Item</span><Separator orientation="vertical" /><span>Item</span><Separator orientation="vertical" /><span>Item</span>
                    </div>
                  </div>
                </Demo>

                <Demo label="Skeleton (loading placeholders)">
                  <div className="flex max-w-md items-center gap-4">
                    <Skeleton className="size-12 rounded-full" />
                    <div className="flex flex-1 flex-col gap-2"><Skeleton className="h-4 w-3/4" /><Skeleton className="h-4 w-1/2" /></div>
                  </div>
                </Demo>

                <Demo label="Carousel (embla-carousel-react)">
                  <Carousel opts={{ loop: true, align: "start" }} className="w-full max-w-lg">
                    <CarouselContent>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <CarouselItem key={n} className="basis-1/2 pl-4">
                          <div className="flex aspect-square items-center justify-center rounded-card border border-border-light bg-surface-tint-2 p-6"><span className="font-display text-display-2xs text-brand">{n}</span></div>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <div className="mt-3 flex items-center justify-end gap-2"><CarouselPrevious /><CarouselNext /></div>
                  </Carousel>
                </Demo>

                <Demo label="Sonner toast (mounted globally in App)">
                  <div className="flex flex-wrap items-center gap-3">
                    <Button variant="secondary" onClick={() => toast("Default toast", { description: "Pop notification bottom-right" })}>Default</Button>
                    <Button variant="secondary" onClick={() => toast.success("Saved", { description: "Changes committed." })}>Success</Button>
                    <Button variant="secondary" onClick={() => toast.error("Failed", { description: "Network unavailable." })}>Error</Button>
                    <Button variant="secondary" onClick={() => toast.info("Heads up", { description: "New feature available." })}>Info</Button>
                    <Button variant="secondary" onClick={() => toast("Action toast", { description: "With undo button.", action: { label: "Undo", onClick: () => toast.success("Undone") } })}>With action</Button>
                  </div>
                </Demo>

                <Demo label="Form (react-hook-form + zod schema)">
                  <form className="flex max-w-md flex-col gap-4" onSubmit={form.handleSubmit(onSubmit)} noValidate>
                    <div className="flex flex-col gap-1.5">
                      <Label>Username</Label>
                      <Input type="text" placeholder="jankowalski" {...form.register("username")} />
                      <p className="font-sans text-xs text-text-muted-alt">Min 2, max 30 chars.</p>
                      {form.formState.errors.username && <p className="font-sans text-xs text-destructive">{form.formState.errors.username.message}</p>}
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <Label>Email</Label>
                      <div className="relative">
                        <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-text-muted-alt" />
                        <Input type="email" placeholder="you@invo.tech" className="pl-9" {...form.register("email")} />
                      </div>
                      {form.formState.errors.email && <p className="font-sans text-xs text-destructive">{form.formState.errors.email.message}</p>}
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <Label>Bio (optional)</Label>
                      <Textarea placeholder="Tell us a little about yourself…" rows={3} {...form.register("bio")} />
                      <p className="font-sans text-xs text-text-muted-alt">Max 140 chars.</p>
                      {form.formState.errors.bio && <p className="font-sans text-xs text-destructive">{form.formState.errors.bio.message}</p>}
                    </div>
                    <div className="flex items-center gap-3">
                      <Button type="submit">Submit</Button>
                      <Button type="button" variant="secondary" onClick={() => { form.reset(); setFormSubmitted(null); }}>Reset</Button>
                    </div>
                    {formSubmitted && <pre className="overflow-x-auto rounded-cta border border-border-light bg-muted p-3 font-mono text-xs">{JSON.stringify(formSubmitted, null, 2)}</pre>}
                  </form>
                </Demo>
              </div>
            </div>

            {/* Parts */}
            <div className="mb-10">
              <h3 className="mb-3 font-sans text-xs font-medium uppercase tracking-[0.56px] text-brand">Parts</h3>
              <div className="flex flex-col gap-6">
                <div>
                  <p className="mb-2 font-sans text-sm font-medium">EyebrowPill</p>
                  <EyebrowPill>Reporting & intelligence</EyebrowPill>
                </div>
                <div>
                  <p className="mb-2 font-sans text-sm font-medium">SectionHeader</p>
                  <div className="rounded-card border border-border-light bg-card p-6">
                    <SectionHeader eyebrow="Our solution" parts={[{ text: "Modular system. ", dim: true }, { text: "One operational data layer." }]} subtitle="Single source of truth for sub-headings + split-tone H2." />
                  </div>
                </div>
                <div>
                  <p className="mb-2 font-sans text-sm font-medium">StatBlock</p>
                  <div className="rounded-card border border-border-light bg-card p-6">
                    <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
                      <StatBlock value={279816}>Service units delivered monthly</StatBlock>
                      <StatBlock value={175} suffix="+">Facilities connected</StatBlock>
                      <StatBlock value={987} suffix="%">×10 — visual ratio</StatBlock>
                      <StatBlock value={24}>Hours/day live</StatBlock>
                    </div>
                  </div>
                </div>
                <div>
                  <p className="mb-2 font-sans text-sm font-medium">HeroMetricCard</p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <HeroMetricCard title="Meals Today" value="12,450" delta="+3.2%" caption="vs yesterday" iconSrc="/images/icons/metric/meals-today.svg" />
                    <HeroMetricCard title="Diet accuracy" value="98.7%" delta="+0.5pp" caption="vs yesterday" iconSrc="/images/icons/metric/diet-accuracy.svg" />
                    <HeroMetricCard title="On-time delivery" value="97.3%" delta="+1.1pp" caption="vs yesterday" iconSrc="/images/icons/metric/on-time-delivery.svg" />
                  </div>
                </div>
                <div>
                  <p className="mb-2 font-sans text-sm font-medium">BenefitCard</p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    <BenefitCard title={benefitSample.title} body={benefitSample.body} />
                    <BenefitCard title="Diet compliance without spreadsheets" body="Connect patient diets, allergens, and special needs to production." />
                    <BenefitCard title="Scale across hospitals without scaling chaos" body="Add a new hospital contract without overhauling your operations." />
                  </div>
                </div>
                <div>
                  <p className="mb-2 font-sans text-sm font-medium">OutcomeChip</p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <OutcomeChip label="Missed cut-offs and SLA breaches" iconSrc="/images/icons/outcome/outcome-warning.svg" />
                    <OutcomeChip label="Overproduction, shortages, and waste" iconSrc="/images/icons/outcome/outcome-warning.svg" />
                  </div>
                </div>
                <div>
                  <p className="mb-2 font-sans text-sm font-medium">ProblemCard</p>
                  <div className="max-w-[280px]">
                    <ProblemCard title="Manual planning" description="Production is planned manually" iconSrc="/images/icons/problem/manual-planning.svg" diagramSrc="/images/sections/problem-cards/manual-planning.webp" />
                  </div>
                </div>
                <div>
                  <p className="mb-2 font-sans text-sm font-medium">SolutionCard</p>
                  <SolutionCard slug={solutionSample.slug} eyebrow={solutionSample.eyebrow} heading={solutionSample.heading} body={solutionSample.body} eyebrowIcon={solutionSample.eyebrowIcon} mockupSrc="/images/sections/solution-cards/demand.webp" />
                </div>
              </div>
            </div>

            {/* Landing widgets */}
            <div className="mb-10">
              <h3 className="mb-3 font-sans text-xs font-medium uppercase tracking-[0.56px] text-brand">Landing widgets (tabs / accordions)</h3>
              <div className="flex flex-col gap-6">
                <div>
                  <p className="mb-2 font-sans text-sm font-medium">IndustryTabs</p>
                  <div className="rounded-card border border-border-light bg-card p-4"><IndustryTabs /></div>
                </div>
                <div>
                  <p className="mb-2 font-sans text-sm font-medium">IndustryTabsCompact</p>
                  <div className="rounded-card border border-border-light bg-card p-4">
                    <IndustryTabsCompact value={industryCompactValue} onValueChange={setIndustryCompactValue} />
                    <p className="mt-3 font-sans text-xs text-text-muted-alt">Active: <code className="rounded bg-muted px-1">{industryCompactValue}</code></p>
                  </div>
                </div>
                <div>
                  <p className="mb-2 font-sans text-sm font-medium">DataAccordion — variant="classic"</p>
                  <div className="rounded-card border border-border-light bg-card p-4">
                    <DataAccordion
                      modelValue={daClassicValue} onChange={setDaClassicValue} items={daDemoItems} variant="classic"
                      className="gap-1 rounded-card border border-border-light bg-surface-tint-2 p-1"
                      itemClass={({ isActive }) => isActive ? "p-3 bg-card border border-border-light rounded-card drop-shadow-card-lift" : "p-3 bg-surface-tint-2 border border-border-light rounded-card"}
                      renderHeader={({ item, isActive }) => (
                        <span className="flex w-full items-center justify-between gap-3">
                          <span className={cn("font-sans font-medium text-body", isActive ? "text-brand" : "text-text-muted-alt")}>{item.label}</span>
                          <span className="text-xs text-text-muted-alt">{isActive ? "−" : "+"}</span>
                        </span>
                      )}
                      renderExpanded={({ item }) => <div className="mt-3 px-3 pb-3"><p className="font-sans text-body-sm text-foreground">{item.body}</p></div>}
                    />
                    <p className="mt-3 font-sans text-xs text-text-muted-alt">Active: <code className="rounded bg-muted px-1">{daClassicValue}</code></p>
                  </div>
                </div>
                <div>
                  <p className="mb-2 font-sans text-sm font-medium">DataAccordion — variant="replacing"</p>
                  <div className="rounded-card border border-border-light bg-card p-4">
                    <DataAccordion
                      modelValue={daReplacingValue} onChange={setDaReplacingValue} items={daDemoItems} variant="replacing" separatorBorder
                      className="border-y border-border-medium"
                      renderHeader={({ item }) => (
                        <span className="flex h-13 items-center gap-3 px-4">
                          <span className="flex-1 font-sans font-medium text-body text-text-muted-alt">{item.label}</span>
                          <span className="text-xs text-text-muted-alt">+</span>
                        </span>
                      )}
                      renderExpanded={({ item }) => (
                        <div className="flex flex-col gap-1 bg-surface-tint-2 p-1">
                          <div className="flex aspect-[16/9] items-center justify-center rounded-card bg-card"><span className="font-display text-display-2xs text-text-muted-alt">[image: {item.label}]</span></div>
                          <div className="rounded-card bg-card p-4 drop-shadow-card-lift"><p className="font-sans font-medium text-body text-brand">{item.label}</p><p className="mt-2 font-sans text-body-sm text-foreground">{item.body}</p></div>
                        </div>
                      )}
                    />
                    <p className="mt-3 font-sans text-xs text-text-muted-alt">Active: <code className="rounded bg-muted px-1">{daReplacingValue}</code></p>
                  </div>
                </div>
              </div>
            </div>

            {/* Chrome */}
            <div className="mb-10">
              <h3 className="mb-3 font-sans text-xs font-medium uppercase tracking-[0.56px] text-brand">Chrome</h3>
              <div className="flex flex-col gap-4">
                <div>
                  <p className="mb-2 font-sans text-sm font-medium">AppLogo</p>
                  <div className="rounded-card border border-border-light bg-card p-6"><AppLogo /></div>
                </div>
              </div>
            </div>

            {/* Full inventory */}
            <div>
              <h3 className="mb-3 font-sans text-xs font-medium uppercase tracking-[0.56px] text-brand">Full inventory</h3>
              <div className="rounded-card border border-border-light bg-card p-6">
                <p className="font-sans text-sm leading-[1.5] text-text-muted-alt">
                  <strong className="text-foreground">14 templates/landing</strong> · HeroSection, IndustryTabsSection, TrustBandSection, ProblemSection, SolutionSection, IndustriesSection, PlatformModulesSection, ConfigureExtendEvolveSection, ReportingIntelligenceSection, OperationalDataSection, OutcomesSection, FinancialImpactSection, SsotSection, CtaFooterSection.<br />
                  <strong className="text-foreground">6 atoms</strong> · EyebrowPill, AppLogo, PageEdgeRules, SolutionCurves, PixelGridPattern, DotGridBackground.<br />
                  <strong className="text-foreground">8 molecules</strong> · SectionHeader, StatBlock, OutcomeChip, BenefitCard, HeroMetricCard, HeroMetricCardCompact, ProblemCard, SolutionCard.<br />
                  <strong className="text-foreground">8 organisms</strong> · AppHeader, AppFooter, MobileStickyCta, SystemGate, LangSwitcher, DataAccordion, IndustryTabs, IndustryTabsCompact.
                </p>
              </div>
            </div>
          </section>
        </main>
      </div>
    </TooltipProvider>
  );
};

export default SystemPage;

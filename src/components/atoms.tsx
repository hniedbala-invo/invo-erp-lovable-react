import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import dotGridSvg from "@/assets/svg/hero-dot-grid.svg?raw";
import dotGridMobileSvg from "@/assets/svg/hero-dot-grid-mobile.svg?raw";
import gridCellUrl from "@/assets/svg/hero-grid-cell.svg?url";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export { gridCellUrl, dotGridMobileSvg };

/* ---------- AppLogo ---------- */
export function AppLogo() {
  return (
    <a href="/" className="inline-flex items-center" aria-label="INVO ERP — home">
      <img src="/images/logo/invo-erp-logo.svg" alt="INVO ERP" className="block h-5 w-auto shrink-0" width={128} height={22} />
    </a>
  );
}

/* ---------- PageEdgeRules ---------- */
export function PageEdgeRules() {
  return (
    <>
      <div aria-hidden="true" className="pointer-events-none fixed inset-y-0 left-1/2 z-[1] hidden h-full w-full max-w-page-frame -translate-x-1/2 lg:block">
        <span className="absolute inset-y-0 left-0 w-px bg-black/[0.08] mix-blend-multiply"></span>
        <span className="absolute inset-y-0 right-0 w-px bg-black/[0.08] mix-blend-multiply"></span>
      </div>
      <div aria-hidden="true" className="pointer-events-none fixed inset-y-0 z-[1] block lg:hidden" style={{ left: "8px", right: "8px" }}>
        <span className="absolute inset-y-0 left-0 w-px bg-black/[0.06] mix-blend-multiply"></span>
        <span className="absolute inset-y-0 right-0 w-px bg-black/[0.06] mix-blend-multiply"></span>
      </div>
    </>
  );
}

/* ---------- EyebrowPill ---------- */
export function EyebrowPill({ tone = "brand", children }: { tone?: "neutral" | "brand" | "muted"; children?: ReactNode }) {
  const toneClass = tone === "brand" ? "text-primary" : tone === "neutral" ? "text-foreground" : "text-muted-foreground";
  return <span className={cn("inline-block font-sans font-medium text-[13px] uppercase leading-none", toneClass)}>{children}</span>;
}

/* ---------- PixelGridPattern ---------- */
const PIXEL_MATRIX = [
  ["r", "m", "l", "m", "w", "r", "l", "l"],
  ["w", "l", "m", "m", "l", "w", "l", "r"],
  ["w", "r", "r", "w", "l", "w", "l", "r"],
];
const PIXEL_COLORS: Record<string, string> = {
  r: "#e8261b",
  m: "rgba(232, 38, 27, 0.6)",
  l: "rgba(232, 38, 27, 0.2)",
  w: "#ffffff",
};
export function PixelGridPattern({ mirror = false }: { mirror?: boolean }) {
  const mobileMatrix = PIXEL_MATRIX.map((row) => row.slice(0, 4));
  return (
    <span aria-hidden="true" className={cn("inline-flex items-center", mirror && "rotate-180 -scale-y-100")}>
      <span className="inline-grid grid-cols-4 grid-rows-3 gap-[3px] sm:hidden">
        {mobileMatrix.flat().map((c, i) => (
          <span key={`m-${i}`} className="size-[9px] rounded-[3px]" style={{ backgroundColor: PIXEL_COLORS[c] }} />
        ))}
      </span>
      <span className="hidden grid-cols-8 grid-rows-3 gap-[3px] sm:inline-grid">
        {PIXEL_MATRIX.flat().map((c, i) => (
          <span key={`d-${i}`} className="size-[9px] rounded-[3px]" style={{ backgroundColor: PIXEL_COLORS[c] }} />
        ))}
      </span>
    </span>
  );
}

/* ---------- DotGridBackground ---------- */
export function DotGridBackground({ mobile = true }: { mobile?: boolean }) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const creamTiles = Array.from(el.querySelectorAll<SVGRectElement>('rect[fill="#fbfaf9"]'));
    if (creamTiles.length === 0) return;

    const CORNERS = [
      [0, 0],
      [1440, 0],
      [0, 935],
      [1440, 935],
    ] as const;
    const sorted = creamTiles
      .map((node) => {
        const x = Number.parseFloat(node.getAttribute("x") ?? "0") + 42;
        const y = Number.parseFloat(node.getAttribute("y") ?? "0") + 42;
        const dist = Math.min(...CORNERS.map(([cx, cy]) => Math.hypot(x - cx, y - cy)));
        return { el: node, dist };
      })
      .sort((a, b) => a.dist - b.dist)
      .map((s) => s.el);

    gsap.set(sorted, { attr: { fill: "#ffffff" } });
    gsap.to(sorted, {
      attr: { fill: "#fbfaf9" },
      duration: 0.45,
      ease: "sine.out",
      stagger: { each: 0.05, from: "start" },
      delay: 0.2,
    });
  }, []);

  return (
    <>
      <div
        ref={containerRef}
        aria-hidden="true"
        className="dot-grid-svg pointer-events-none absolute left-1/2 top-6 -z-10 aspect-[1440/935] w-full max-w-page-frame -translate-x-1/2 overflow-hidden hidden xl:block"
        style={{
          maskImage: "radial-gradient(ellipse 75% 75% at 50% 40%, black 0%, black 50%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 75% 75% at 50% 40%, black 0%, black 50%, transparent 100%)",
        }}
        dangerouslySetInnerHTML={{ __html: dotGridSvg }}
      />
      {mobile && (
        <div
          aria-hidden="true"
          className="dot-grid-svg pointer-events-none absolute left-1/2 top-[487px] -z-10 h-102 w-89 -translate-x-1/2 overflow-hidden lg:hidden"
          style={{
            maskImage: "radial-gradient(ellipse 75% 75% at 50% 50%, black 0%, black 50%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 75% 75% at 50% 50%, black 0%, black 50%, transparent 100%)",
          }}
          dangerouslySetInnerHTML={{ __html: dotGridMobileSvg }}
        />
      )}
    </>
  );
}

/* ---------- SolutionCurves ---------- */
export function SolutionCurves({ flipped = false, className }: { flipped?: boolean; className?: string }) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const pathLeftRef = useRef<SVGPathElement | null>(null);
  const pathRightRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!svgRef.current || !pathLeftRef.current || !pathRightRef.current) return;

    const lenL = pathLeftRef.current.getTotalLength();
    const lenR = pathRightRef.current.getTotalLength();
    gsap.set(pathLeftRef.current, { strokeDasharray: lenL, strokeDashoffset: lenL });
    gsap.set(pathRightRef.current, { strokeDasharray: lenR, strokeDashoffset: lenR });

    const tween = gsap.to([pathLeftRef.current, pathRightRef.current], {
      strokeDashoffset: 0,
      duration: 1.4,
      ease: "power2.inOut",
      scrollTrigger: { trigger: svgRef.current, start: "top 85%", toggleActions: "play none none none", once: true },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1440 255"
      fill="none"
      aria-hidden="true"
      className={cn("solution-curves-svg pointer-events-none h-auto", className)}
      style={flipped ? { transform: "scaleY(-1)" } : undefined}
    >
      <path ref={pathLeftRef} d="M0.5 0 V 6.75708 C 0.5 37.4811 23.37 63.8701 54.96 69.6245 L 666.10 180.97 C 697.66 186.724 720 213.113 720 243.837 V 255" stroke="#F0EDED" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      <path ref={pathRightRef} d="M1439.5 0 V 6.75708 C 1439.5 37.4811 1416.63 63.8701 1385.04 69.6245 L 773.90 180.97 C 742.34 186.724 720 213.113 720 243.837 V 255" stroke="#F0EDED" strokeWidth="1" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

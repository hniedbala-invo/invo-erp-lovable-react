import { useEffect, useRef, useState, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* useGsapContext — scoped gsap.context, reduced-motion aware, reverts on unmount */
export function useGsapContext(
  scopeRef: RefObject<HTMLElement | null>,
  fn: () => void,
  deps: unknown[] = [],
) {
  const fnRef = useRef(fn);
  fnRef.current = fn;

  useEffect(() => {
    if (!scopeRef.current) return;
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => fnRef.current(), scopeRef.current);
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(raf);
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/* useCountUp — number counter triggered by ScrollTrigger */
export function useCountUp(
  elRef: RefObject<HTMLElement | null>,
  finalValue: number,
  options: {
    duration?: number;
    format?: (v: number) => string;
    suffix?: string;
    start?: string;
  } = {},
) {
  const {
    duration = 2.0,
    format = (v) => Math.floor(v).toLocaleString("en-US"),
    suffix = "",
    start = "top 80%",
  } = options;

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = format(finalValue) + suffix;
      return;
    }

    const obj = { val: 0 };
    el.textContent = format(0) + suffix;

    const tween = gsap.to(obj, {
      val: finalValue,
      duration,
      ease: "power1.out",
      scrollTrigger: { trigger: el, start, once: true },
      onUpdate: () => {
        el.textContent = format(obj.val) + suffix;
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finalValue]);
}

/* useCardHover — lift -4px + shadow on hover */
export function useCardHover(elRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = elRef.current;
    if (!el) return;
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const originalShadow = window.getComputedStyle(el).boxShadow;
    const enter = () => {
      gsap.to(el, { y: -4, boxShadow: "0 8px 24px rgba(0,0,0,0.08)", duration: 0.25, ease: "power1.out" });
    };
    const leave = () => {
      gsap.to(el, { y: 0, boxShadow: originalShadow, duration: 0.25, ease: "power1.out" });
    };
    el.addEventListener("mouseenter", enter);
    el.addEventListener("mouseleave", leave);
    return () => {
      el.removeEventListener("mouseenter", enter);
      el.removeEventListener("mouseleave", leave);
    };
  }, [elRef]);
}

/* useHeaderAutoHide */
export function useHeaderAutoHide(threshold = 60, deadzone = 8) {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    let lastY = window.scrollY;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        const delta = y - lastY;
        if (Math.abs(delta) < deadzone) return;
        if (y <= threshold) setHidden(false);
        else setHidden(delta > 0);
        lastY = y;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [threshold, deadzone]);
  return { hidden };
}

/* useStickyHeaderBg */
export function useStickyHeaderBg(threshold = 80) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setScrolled(window.scrollY > threshold));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [threshold]);
  return { scrolled };
}

/* useSlideIndicator — tracks [data-state=active] within wrapper */
export function useSlideIndicator(
  wrapperRef: RefObject<HTMLElement | null>,
  activeKey: string,
  activeSelector = '[data-state="active"]',
) {
  const [style, setStyle] = useState<{ left: string; width: string; opacity: string }>({
    left: "0px",
    width: "0px",
    opacity: "0",
  });

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    const update = () => {
      const activeEl = wrapper.querySelector<HTMLElement>(activeSelector);
      if (!activeEl) return;
      const wRect = wrapper.getBoundingClientRect();
      const aRect = activeEl.getBoundingClientRect();
      setStyle({
        left: `${aRect.left - wRect.left}px`,
        width: `${aRect.width}px`,
        opacity: "1",
      });
    };
    const r1 = requestAnimationFrame(() => requestAnimationFrame(update));
    const t1 = setTimeout(update, 50);
    const t2 = setTimeout(update, 200);
    window.addEventListener("resize", update, { passive: true });
    return () => {
      cancelAnimationFrame(r1);
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener("resize", update);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeKey]);

  return style;
}

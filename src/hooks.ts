import { useCallback, useEffect, useRef, useState } from "react";

/* Respect the user's motion preference everywhere. */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

/* One-shot IntersectionObserver visibility. */
export function useInView<T extends HTMLElement>(
  rootMargin = "0px 0px -8% 0px",
  threshold = 0.12
): [React.RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setInView(true);
            io.disconnect();
          }
        }
      },
      { rootMargin, threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin, threshold]);
  return [ref, inView];
}

/* Decode/scramble text effect — settles left to right. */
const POOL = "▓▒░<>/|=+*#10";
export function useScramble(text: string, enabled = true): string {
  const reduced = usePrefersReducedMotion();
  const [out, setOut] = useState(enabled && !reduced ? "" : text);
  useEffect(() => {
    if (!enabled || reduced) {
      setOut(text);
      return;
    }
    let raf = 0;
    let frame = 0;
    const total = Math.max(18, Math.min(46, text.length * 2 + 8));
    const step = () => {
      frame++;
      const progress = frame / total;
      const solved = Math.floor(progress * text.length);
      let s = text.slice(0, solved);
      for (let i = solved; i < text.length; i++) {
        const ch = text[i];
        s += ch === " " ? " " : POOL[Math.floor(Math.random() * POOL.length)];
      }
      setOut(frame >= total ? text : s);
      if (frame < total) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [text, enabled, reduced]);
  return out;
}

/* Eased numeric counter that starts when `active` flips true. */
export function useCountUp(target: number, active: boolean, duration = 1500): number {
  const reduced = usePrefersReducedMotion();
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!active) return;
    if (reduced) {
      setValue(target);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(2, -10 * p);
      setValue(target * (p >= 1 ? 1 : eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, active, duration, reduced]);
  return value;
}

/* Scroll-spy for the fixed nav: the section that owns a horizontal line at
   ~38% of the viewport is active. Computed on scroll (no IntersectionObserver
   callback races), and the last section is pinned once the document is
   scrolled to its end — short bottom sections never fail to light up.
   While the line sits over an untracked stretch (hero, quotes interlude) the
   previous highlight is kept, as before. */
export function useActiveSection(ids: string[]): string {
  const [active, setActive] = useState("");
  const key = ids.join(",");
  useEffect(() => {
    const sectionIds = key ? key.split(",") : [];
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.38;
      let next: string | null = null;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const { top, bottom } = el.getBoundingClientRect();
        if (top <= line && bottom > line) next = id;
      }
      const atEnd =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atEnd && sectionIds.length) next = sectionIds[sectionIds.length - 1];
      if (next !== null) setActive(next);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("load", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("load", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [key]);
  return active;
}

/* Live wall clock in a given IANA timezone. */
export function useClock(timeZone: string): string {
  const format = useCallback(() => {
    try {
      return new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
        timeZone,
      }).format(new Date());
    } catch {
      return new Date().toLocaleTimeString();
    }
  }, [timeZone]);
  const [time, setTime] = useState(format);
  useEffect(() => {
    const id = window.setInterval(() => setTime(format()), 1000);
    return () => window.clearInterval(id);
  }, [format]);
  return time;
}

/* Character counter driving the terminal typewriter. */
export function useTypedChars(total: number, active: boolean): number {
  const reduced = usePrefersReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!active) return;
    if (reduced) {
      setN(total);
      return;
    }
    let count = 0;
    const id = window.setInterval(() => {
      count += 1;
      setN(count);
      if (count >= total) window.clearInterval(id);
    }, 22);
    return () => window.clearInterval(id);
  }, [total, active, reduced]);
  return Math.min(n, total);
}

/* Scroll progress (0..1) of an element travelling through the viewport,
   written straight to a DOM node to avoid re-renders. */
export function useScrollProgressRef<T extends HTMLElement>(): [
  React.RefObject<T | null>,
  React.RefObject<HTMLDivElement | null>
] {
  const trackRef = useRef<T | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const track = trackRef.current;
      const bar = barRef.current;
      if (!track || !bar) return;
      const rect = track.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.6 - rect.top) / rect.height));
      bar.style.transform = `scaleY(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return [trackRef, barRef];
}
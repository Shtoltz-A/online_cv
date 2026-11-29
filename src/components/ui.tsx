import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/utils/cn";
import { useInView } from "@/hooks";

/* Brand marks (lucide dropped brand icons). */
export function GithubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.72-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.76.12 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.66.41.36.77 1.05.77 2.13 0 1.54-.01 2.78-.01 3.16 0 .3.2.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export function LinkedinIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.55V9h3.57v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.55C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

/* Scroll-reveal wrapper. */
export function Reveal({
  children,
  delay = 0,
  className,
  style,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={cn("reveal", inView && "is-in", className)}
      style={{ transitionDelay: `${delay}ms`, ...style }}
    >
      {children}
    </div>
  );
}

/* HUD corner brackets for panels. */
export function Corners({ className }: { className?: string }) {
  return (
    <>
      <span aria-hidden className={cn("hud-corner top-0 left-0 border-t border-l rounded-tl", className)} />
      <span aria-hidden className={cn("hud-corner top-0 right-0 border-t border-r rounded-tr", className)} />
      <span aria-hidden className={cn("hud-corner bottom-0 left-0 border-b border-l rounded-bl", className)} />
      <span aria-hidden className={cn("hud-corner bottom-0 right-0 border-b border-r rounded-br", className)} />
    </>
  );
}

/* Section shell with numbered eyebrow + display heading. */
export function Section({
  id,
  index,
  eyebrow,
  title,
  lede,
  children,
  className,
}: {
  id: string;
  index: string;
  eyebrow: string;
  title: ReactNode;
  lede?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("relative scroll-mt-24 py-20 md:py-28", className)}>
      <div className="shell">
        <Reveal>
          <p className="mono-tag mb-4 flex items-center gap-3">
            <span className="text-signal">[</span> {index} / {eyebrow}{" "}
            <span className="text-signal">]</span>
            <span className="h-px w-16 bg-gradient-to-r from-signal/60 to-transparent" />
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-fog sm:text-4xl md:text-[2.75rem] md:leading-[1.1]">
            {title}
          </h2>
          {lede && <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-mist">{lede}</p>}
        </Reveal>
        <div className="mt-10 md:mt-14">{children}</div>
      </div>
    </section>
  );
}

/* Telecom-style 5-segment signal meter. */
export function SignalMeter({
  level,
  active,
  color,
  baseDelay = 0,
}: {
  level: number;
  active: boolean;
  color: string;
  baseDelay?: number;
}) {
  return (
    <span className="flex items-end gap-[3px]" aria-label={`proficiency ${level} of 5`} role="img">
      {[1, 2, 3, 4, 5].map((i) => {
        const on = active && i <= level;
        return (
          <span
            key={i}
            className={cn("seg", on && "on")}
            style={{
              height: `${6 + i * 3}px`,
              transitionDelay: `${baseDelay + i * 70}ms`,
              background: on ? color : undefined,
              boxShadow: on ? `0 0 8px ${color}55` : undefined,
            }}
          />
        );
      })}
    </span>
  );
}

/* Small labelled era badge. */
export function EraBadge({ color, label }: { color: string; label: string }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] tracking-[0.14em] uppercase"
      style={{ color, borderColor: `${color}55`, background: `${color}12` }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />
      {label}
    </span>
  );
}
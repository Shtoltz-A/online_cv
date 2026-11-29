import { useEffect, useState } from "react";
import { ArrowDown, ChevronDown, Download, Mail } from "lucide-react";
import NeuralCanvas from "@/components/NeuralCanvas";
import { Corners, GithubIcon, LinkedinIcon } from "@/components/ui";
import { profile, stats, ticker } from "@/data/resume";
import { useClock, useCountUp, useInView, useScramble } from "@/hooks";

function RoleRotator() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setI((v) => (v + 1) % profile.roles.length), 3200);
    return () => window.clearInterval(id);
  }, []);
  const text = useScramble(profile.roles[i]);
  return (
    <p className="flex h-6 items-center gap-2 font-mono text-sm text-signal md:text-base">
      <span className="text-dim">~/role $</span>
      <span>{text}</span>
      <span className="cursor-blink inline-block h-4 w-[8px] bg-pulse" />
    </p>
  );
}

function Stat({ value, suffix, label, decimals = 0, delay }: {
  value: number;
  suffix: string;
  label: string;
  decimals?: number;
  delay: number;
}) {
  const [ref, inView] = useInView<HTMLDivElement>();
  const n = useCountUp(value, inView, 1600 + delay);
  return (
    <div ref={ref}>
      <p className="font-display text-[1.7rem] font-bold leading-none tracking-tight text-fog md:text-3xl">
        {n.toFixed(decimals)}
        <span className="text-signal">{suffix}</span>
      </p>
      <p className="mono-tag mt-2 text-[10px]">{label}</p>
    </div>
  );
}

function OperatorCard() {
  const clock = useClock(profile.timezone);
  const rows: { k: string; v: React.ReactNode }[] = [
    {
      k: "Status",
      v: (
        <span className="flex items-center gap-1.5 text-pulse">
          <span className="dot-live h-1.5 w-1.5 rounded-full bg-pulse" /> AVAILABLE
        </span>
      ),
    },
    { k: "Location", v: <span>{profile.location}</span> },
    { k: "Coords", v: <span className="text-mist">{profile.coordinates}</span> },
    { k: "Local time", v: <span className="tabular-nums text-signal">{clock} <span className="text-dim">CET</span></span> },
    { k: "Current", v: <span>{profile.current}</span> },
  ];
  return (
    <div className="float-slow hud panel relative w-full max-w-sm p-6 backdrop-blur-md">
      <Corners />
      <div className="flex items-center justify-between">
        <p className="mono-tag text-[10px]">Operator profile</p>
        <span className="chip">v2.6</span>
      </div>

      <div className="mt-5 flex items-center gap-4">
        <div className="relative h-20 w-20 shrink-0">
          <span className="spin-slow absolute inset-0 rounded-full border border-dashed border-signal/50" />
          <span className="absolute inset-[7px] rounded-full border border-edge bg-raised" />
          <span className="grad-text absolute inset-0 flex items-center justify-center font-display text-2xl font-bold">
            {profile.initials}
          </span>
        </div>
        <div>
          <p className="font-display text-lg font-bold leading-tight text-fog">{profile.name}</p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-mist">
            {profile.title}
          </p>
          <p className="mt-1 font-mono text-[10px] text-dim">{profile.subtitle}</p>
        </div>
      </div>

      <div className="mt-5">
        {rows.map((r) => (
          <div key={r.k} className="flex items-center justify-between gap-3 border-b border-edge/50 py-2.5 last:border-0">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-dim">{r.k}</span>
            <span className="text-right font-mono text-xs text-fog">{r.v}</span>
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {["LLM", "RAG", "MLOps", "Edge", "5G"].map((t) => (
          <span key={t} className="chip">{t}</span>
        ))}
      </div>

      <div className="mt-5">
        <div className="barcode h-7 w-full opacity-50" />
        <p className="mt-2 font-mono text-[9.5px] tracking-[0.22em] text-dim">
          ID SIG/AN-042 · FIELD RECORD 2015—2026
        </p>
      </div>
    </div>
  );
}

export default function Hero() {
  const first = useScramble(profile.firstName.toUpperCase());
  const last = useScramble(profile.lastName.toUpperCase());
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-28 pb-16">
      <NeuralCanvas className="absolute inset-0 print-hide" />
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-b from-transparent to-abyss" aria-hidden="true" />

      <div className="shell relative z-10 grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <div className="rise inline-flex items-center gap-2.5 rounded-full border border-pulse/30 bg-pulse/10 px-3.5 py-1.5" style={{ animationDelay: "40ms" }}>
            <span className="dot-live h-2 w-2 rounded-full bg-pulse text-pulse" />
            <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-pulse">
              {profile.availability} · {profile.availabilityNote}
            </span>
          </div>

          <p className="rise mono-tag mt-7" style={{ animationDelay: "120ms" }}>
            {"//"} {profile.title} — {profile.subtitle}
          </p>

          <h1
            className="rise mt-3 font-display text-[clamp(2.9rem,8.5vw,5.9rem)] font-bold leading-[0.98] tracking-tight whitespace-nowrap"
            style={{ animationDelay: "200ms" }}
          >
            <span className="text-fog">{first}</span> <span className="grad-text">{last}</span>
          </h1>

          <div className="rise mt-5" style={{ animationDelay: "300ms" }}>
            <RoleRotator />
          </div>

          <p className="rise mt-6 max-w-xl text-[15px] leading-relaxed text-mist md:text-base" style={{ animationDelay: "380ms" }}>
            {profile.summary}
          </p>

          <div className="rise no-print mt-8 flex flex-wrap items-center gap-3" style={{ animationDelay: "460ms" }}>
            <a href="#experience" className="btn btn-primary px-6 py-3 text-sm">
              View experience <ArrowDown size={15} strokeWidth={2.5} />
            </a>
            <button type="button" onClick={() => window.print()} className="btn btn-ghost px-6 py-3 text-sm">
              <Download size={15} /> Download CV
            </button>
            <div className="ml-1 flex items-center gap-2">
              <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-ghost p-3" aria-label="GitHub profile">
                <GithubIcon size={16} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost p-3" aria-label="LinkedIn profile">
                <LinkedinIcon size={16} />
              </a>
              <a href={`mailto:${profile.email}`} className="btn btn-ghost p-3" aria-label="Send email">
                <Mail size={16} />
              </a>
            </div>
          </div>

          <div className="rise mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-edge/60 pt-7 sm:grid-cols-4" style={{ animationDelay: "560ms" }}>
            {stats.map((s, i) => (
              <Stat key={s.label} value={s.value} suffix={s.suffix} label={s.label} decimals={s.decimals} delay={i * 120} />
            ))}
          </div>
        </div>

        <div className="rise hidden justify-self-end md:flex lg:pl-6" style={{ animationDelay: "520ms" }}>
          <OperatorCard />
        </div>
      </div>

      <a
        href="#about"
        className="no-print absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-dim transition-colors hover:text-signal md:flex"
        aria-label="Scroll to about section"
      >
        <span className="font-mono text-[9px] tracking-[0.34em]">SCROLL</span>
        <ChevronDown size={15} className="scroll-hint text-signal" />
      </a>
    </section>
  );
}

export function TechTicker() {
  const items = [...ticker, ...ticker];
  return (
    <div className="marquee no-print relative overflow-hidden border-y border-edge/60 bg-ink/70 py-3.5">
      <div className="marquee-track">
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0 items-center" aria-hidden={half === 1}>
            {items.slice(half * ticker.length, (half + 1) * ticker.length).map((t, i) => (
              <span key={`${half}-${i}`} className="flex items-center gap-8 pr-8 font-mono text-xs uppercase tracking-[0.22em] text-mist">
                {t}
                <span className="text-[7px] text-signal/70">◆</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
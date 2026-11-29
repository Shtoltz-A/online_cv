import { useEffect, useState } from "react";
import { ArrowDown, ChevronDown, Download, Mail } from "lucide-react";
import NeuralCanvas from "@/components/NeuralCanvas";
import { Corners, GithubIcon, LinkedinIcon } from "@/components/ui";
import { profile, ticker } from "@/data/resume";
import { useClock, useScramble } from "@/hooks";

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

function PortraitCard() {
  const clock = useClock(profile.timezone);
  return (
    <div className="w-full max-w-[26rem]">
      <div className="hud panel relative overflow-hidden p-4 backdrop-blur-md">
      <Corners />
      <div className="flex items-center justify-between px-1">
        <p className="mono-tag text-[10px]">Operator profile</p>
        <span className="chip">v2.6</span>
      </div>

      <div className="relative mt-4 overflow-hidden rounded-xl border border-edge">
        <img
          src={profile.photo}
          alt={`Portrait of ${profile.name}`}
          className="aspect-[4/5] w-full object-cover"
          loading="lazy"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-abyss/85 via-transparent to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5">
          <p className="font-display text-xl font-bold leading-tight text-fog">{profile.name}</p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-signal">
            {profile.title}
          </p>
          <p className="mt-1 font-mono text-[10px] text-mist">{profile.subtitle}</p>
        </div>
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between gap-3 border-b border-edge/50 py-2.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-dim">Status</span>
          <span className="flex items-center gap-1.5 font-mono text-xs text-amp">
            <span className="dot-live h-1.5 w-1.5 rounded-full bg-amp" /> WORK IN PROGRESS
          </span>
        </div>
        <div className="flex items-center justify-between gap-3 border-b border-edge/50 py-2.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-dim">Location</span>
          <span className="text-right font-mono text-xs text-fog">{profile.location}</span>
        </div>
        <div className="flex items-center justify-between gap-3 py-2.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-dim">Local time</span>
          <span className="text-right font-mono text-xs tabular-nums text-signal">
            {clock} <span className="text-dim">CET</span>
          </span>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {["LLM", "RAG", "Python", "API", "Telecom"].map((t) => (
          <span key={t} className="chip">{t}</span>
        ))}
      </div>

      <div className="mt-4">
        <div className="barcode h-7 w-full opacity-50" />
        <p className="mt-2 font-mono text-[9.5px] tracking-[0.22em] text-dim">
          ID SIG/{profile.initials} · FIELD RECORD 2016—2026
        </p>
      </div>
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

      <div className="shell relative z-10 grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <div className="rise inline-flex items-center gap-2.5 rounded-full border border-amp/30 bg-amp/10 px-3.5 py-1.5" style={{ animationDelay: "40ms" }}>
            <span className="dot-live h-2 w-2 rounded-full bg-amp text-amp" />
            <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-amp">
              {profile.availability} · Toulouse, France
            </span>
          </div>

          <p className="rise mono-tag mt-7" style={{ animationDelay: "120ms" }}>
            {"//"} {profile.title} — {profile.subtitle}
          </p>

          <h1
            className="rise mt-3 font-display text-[clamp(2.4rem,6.2vw,4.8rem)] font-bold leading-[0.98] tracking-tight"
            style={{ animationDelay: "200ms" }}
          >
            <span className="block text-fog">{first}</span>
            <span className="block grad-text">{last}</span>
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

          <div className="rise mt-12 border-t border-edge/60 pt-7" style={{ animationDelay: "560ms" }}>
            <p className="max-w-xl font-mono text-[12.5px] leading-relaxed text-dim">
              <span className="text-pulse">$</span> {profile.tagline}
            </p>
          </div>
        </div>

        <div className="rise hidden justify-self-end md:flex" style={{ animationDelay: "520ms" }}>
          <PortraitCard />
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
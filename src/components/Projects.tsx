import { useRef, useState } from "react";
import { ArrowUpRight, FolderOpen } from "lucide-react";
import { cn } from "@/utils/cn";
import { Corners, GithubIcon, Reveal, Section } from "@/components/ui";
import { eraMeta, profile, projects, type Era, type Project } from "@/data/resume";
import { usePrefersReducedMotion } from "@/hooks";

const accents = {
  signal: "#38e1ff",
  pulse: "#55f28e",
  amp: "#ffb454",
  wave: "#c98bff",
} as const;

type Filter = "all" | Era;

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All builds" },
  { id: "ai", label: "AI / ML" },
  { id: "software", label: "Software" },
  { id: "telecom", label: "Telecom" },
];

function Sparkline({ values, color, id }: { values: number[]; color: string; id: string }) {
  const W = 140;
  const H = 44;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const pts = values.map((v, i) => {
    const x = 2 + (i / (values.length - 1)) * (W - 6);
    const y = H - 5 - ((v - min) / span) * (H - 12);
    return [x, y] as const;
  });
  const line = pts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const area = `${line} L${pts[pts.length - 1][0].toFixed(1)} ${H - 2} L2 ${H - 2} Z`;
  const [lx, ly] = pts[pts.length - 1];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-[130px] shrink-0 sm:w-[140px]" aria-hidden="true" id={id}>
      <path d={area} fill={`${color}14`} />
      <path d={line} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" pathLength={1} className="spark-path" />
      <circle cx={lx} cy={ly} r="2.6" fill={color} />
    </svg>
  );
}

function ProjectCard({ p, index }: { p: Project; index: number }) {
  const ref = useRef<HTMLElement | null>(null);
  const reduced = usePrefersReducedMotion();
  const color = accents[p.accent];

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || reduced || e.pointerType !== "mouse") return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    el.style.transform = `perspective(900px) rotateX(${((0.5 - y) * 6).toFixed(2)}deg) rotateY(${((x - 0.5) * 8).toFixed(2)}deg) translateY(-3px)`;
    el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "";
    el.style.setProperty("--mx", "50%");
    el.style.setProperty("--my", "50%");
  };

  return (
    <div className="card-in" style={{ animationDelay: `${index * 80}ms` }}>
      <article
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className="tilt-card hud panel group relative flex h-full flex-col overflow-hidden p-6"
      >
        <Corners />
        <div className="tilt-glare pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="flex items-center gap-3">
          <span
            className="flex h-9 w-9 items-center justify-center rounded-lg border"
            style={{ color, borderColor: `${color}45`, background: `${color}12` }}
          >
            <FolderOpen size={16} />
          </span>
          <div className="flex flex-wrap gap-1.5">
            {p.categories.map((c) => (
              <span key={c} className="chip" style={{ color: eraMeta[c].color, borderColor: `${eraMeta[c].color}40` }}>
                {c === "ai" ? "AI/ML" : c}
              </span>
            ))}
          </div>
          <span className="ml-auto font-mono text-[11px] text-dim">{p.year}</span>
          <a
            href={p.repo}
            target="_blank"
            rel="noreferrer"
            aria-label={`${p.name} source code`}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-edge text-mist transition-colors hover:border-signal/60 hover:text-signal"
          >
            <GithubIcon size={14} />
          </a>
          <a
            href={p.link}
            target="_blank"
            rel="noreferrer"
            aria-label={`${p.name} case study`}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-edge text-mist transition-colors hover:border-signal/60 hover:text-signal"
          >
            <ArrowUpRight size={14} />
          </a>
        </div>

        <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-fog transition-colors group-hover:text-signal">
          {p.name}
        </h3>
        <p className="mt-0.5 font-mono text-[10.5px] uppercase tracking-[0.16em]" style={{ color }}>
          {p.tagline}
        </p>
        <p className="mt-2.5 text-[13px] leading-relaxed text-mist">{p.description}</p>

        <div className="mt-5 flex items-end justify-between gap-4">
          <div className="space-y-3">
            {p.metrics.map((m) => (
              <div key={m.label}>
                <p className="font-display text-xl font-bold leading-none" style={{ color }}>
                  {m.value}
                </p>
                <p className="mono-tag mt-1 text-[9px]">{m.label}</p>
              </div>
            ))}
          </div>
          <Sparkline values={p.spark} color={color} id={`spark-${p.id}`} />
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5 border-t border-edge/50 pt-4">
          {p.stack.map((t) => (
            <span key={t} className="chip">{t}</span>
          ))}
        </div>
      </article>
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = projects.filter((p) => filter === "all" || p.categories.includes(filter));
  const countFor = (f: Filter) =>
    f === "all" ? projects.length : projects.filter((p) => p.categories.includes(f)).length;

  return (
    <Section
      id="projects"
      index="04"
      eyebrow="Selected work"
      title={
        <>
          Builds with <span className="grad-text">receipts.</span>
        </>
      }
      lede="A few systems I'm proud of — each one measured after it shipped, not just before the demo."
    >
      <Reveal>
        <div className="no-print mb-8 flex flex-wrap items-center gap-2">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              aria-pressed={filter === f.id}
              className={cn(
                "rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-all duration-300",
                filter === f.id
                  ? "border-signal/70 bg-signal/15 text-signal shadow-[0_0_18px_-6px_rgba(56,225,255,0.6)]"
                  : "border-edge text-mist hover:border-signal/40 hover:text-fog"
              )}
            >
              {f.label}
              <span className="ml-1.5 opacity-60">{countFor(f.id)}</span>
            </button>
          ))}
          <span className="mono-tag ml-auto hidden text-[10px] sm:block">
            Showing {shown.length} / {projects.length}
          </span>
        </div>
      </Reveal>

      <Reveal>
        <div key={filter} className="grid gap-5 md:grid-cols-2">
          {shown.map((p, i) => (
            <ProjectCard key={p.id} p={p} index={i} />
          ))}
        </div>
      </Reveal>

      <Reveal delay={100}>
        <div className="no-print mt-8 flex justify-center">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-signal transition-colors hover:text-pulse"
          >
            More experiments on GitHub
            <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </Reveal>
    </Section>
  );
}
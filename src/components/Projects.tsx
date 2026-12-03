import { useRef, useState } from "react";
import { ArrowUpRight, FolderOpen } from "lucide-react";
import { cn } from "@/utils/cn";
import { Corners, GithubIcon, Reveal, Section } from "@/components/ui";
import { profile, projects, type Project } from "@/data/resume";
import { usePrefersReducedMotion } from "@/hooks";

const accents = {
  signal: "#38e1ff",
  pulse: "#55f28e",
  amp: "#ffb454",
  wave: "#c98bff",
} as const;

/** Card chip label + filter key for a project. */
const catOf = (p: Project) => p.category ?? "AI / LLM";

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
          <span className="chip">{catOf(p)}</span>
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
          {p.link && p.link !== p.repo && (
            <a
              href={p.link}
              target="_blank"
              rel="noreferrer"
              aria-label={`${p.name} live site`}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-edge text-mist transition-colors hover:border-signal/60 hover:text-signal"
            >
              <ArrowUpRight size={14} />
            </a>
          )}
        </div>

        <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-fog transition-colors group-hover:text-signal">
          {p.name}
        </h3>
        <p className="mt-0.5 font-mono text-[10.5px] uppercase tracking-[0.16em]" style={{ color }}>
          {p.tagline}
        </p>
        {p.description.split("\n\n").map((para) => (
          <p key={para.slice(0, 24)} className="mt-2.5 text-[13px] leading-relaxed text-mist">
            {para}
          </p>
        ))}

        <div className="mt-auto flex flex-wrap gap-1.5 border-t border-edge/50 pt-4">
          {p.stack.map((t) => (
            <span key={t} className="chip">{t}</span>
          ))}
        </div>
      </article>
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<string>("all");
  /* Filter tabs are derived from the projects' own categories (in data order). */
  const categories = [...new Set(projects.map(catOf))];
  const shown = filter === "all" ? projects : projects.filter((p) => catOf(p) === filter);
  const countFor = (c: string) =>
    c === "all" ? projects.length : projects.filter((p) => catOf(p) === c).length;

  return (
    <Section
      id="projects"
      index="04"
      eyebrow="Projects"
      title={
        <>
          Open-source tools &<span className="grad-text"> experiments.</span>
        </>
      }
      lede="A growing collection of open-source AI apps, multi-agent workflows, and developer tools built from scratch."
    >
      <Reveal>
        <div
          className="no-print mb-8 flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter projects by category"
        >
          {["all", ...categories].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setFilter(c)}
              aria-pressed={filter === c}
              className={cn(
                "rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-all duration-300",
                filter === c
                  ? "border-signal/70 bg-signal/15 text-signal shadow-[0_0_18px_-6px_rgba(56,225,255,0.6)]"
                  : "border-edge text-mist hover:border-signal/40 hover:text-fog"
              )}
            >
              {c === "all" ? "All" : c}
              <span className="ml-1.5 opacity-60">{countFor(c)}</span>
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

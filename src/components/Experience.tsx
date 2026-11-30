import { eraMeta, experience, type Role } from "@/data/resume";
import { EraBadge, Reveal, Section } from "@/components/ui";
import { useScrollProgressRef } from "@/hooks";

function TimelineItem({ role, index }: { role: Role; index: number }) {
  const eras = role.eras.map((e) => eraMeta[e]);
  const [meta] = eras;
  const paragraphs = role.summary.split(/\n\s*\n/);
  return (
    <li>
      <Reveal delay={index * 60} className="relative pl-10 md:pl-12">
        <span
          className="rail-dot absolute left-0 top-2 h-[15px] w-[15px] rounded-full border-2 bg-abyss print-hide"
          style={{ borderColor: meta.color, color: meta.color }}
          aria-hidden="true"
        />
        <article className="panel group p-6 transition-colors duration-300 hover:border-signal/40 md:p-7">
          <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
            <div>
              <h3 className="font-display text-xl font-bold tracking-tight text-fog">{role.role}</h3>
              <p className="mt-1 text-sm font-semibold" style={{ color: meta.color }}>
                {role.company}
                <span className="ml-2 font-mono text-[11px] font-normal uppercase tracking-[0.12em] text-dim">
                  {role.location}
                </span>
              </p>
            </div>
            <div className="flex flex-col items-end gap-2">
              <span className="font-mono text-xs font-semibold tracking-[0.14em] text-mist">{role.period}</span>
              <div className="flex flex-wrap justify-end gap-1.5">
                {eras.map((era) => (
                  <EraBadge key={era.short} color={era.color} label={era.short} />
                ))}
              </div>
            </div>
          </div>

          {paragraphs.map((p, i) => (
            <p key={i} className={i === 0 ? "mt-3 text-sm leading-relaxed text-mist" : "mt-3 text-sm leading-relaxed text-mist"}>
              {p}
            </p>
          ))}

          <ul className="mt-4 space-y-2.5">
            {role.highlights.map((pt) => (
              <li key={pt} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-mist">
                <span className="mt-[3px] shrink-0 text-[10px]" style={{ color: meta.color }}>▸</span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5 space-y-2">
            {Object.entries(role.stack).map(([group, items]) => (
              <div key={group} className="flex flex-wrap items-center gap-1.5">
                <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.18em] text-dim">{group}</span>
                {items.map((t) => (
                  <span key={t} className="chip">{t}</span>
                ))}
              </div>
            ))}
          </div>
        </article>
      </Reveal>
    </li>
  );
}

export default function Experience() {
  const [trackRef, barRef] = useScrollProgressRef<HTMLDivElement>();
  const eras = [...new Set(experience.flatMap((r) => r.eras))];
  const years = experience.map((r) => r.period.match(/\d{4}/)?.[0] ?? "").filter(Boolean);
  const firstYear = years[years.length - 1];
  const lastYear = years[0];
  return (
    <Section
      id="experience"
      index="02"
      eyebrow="Career"
      title={
        <>
          From field audits to <span className="grad-text">LLM pipelines.</span>
        </>
      }
      lede="Four roles, two industries, one habit: automate the tedious and keep the deployments boring."
    >
      <Reveal>
        <div className="mb-10 flex flex-wrap items-center gap-2.5">
          {eras.map((e) => (
            <EraBadge key={e} color={eraMeta[e].color} label={eraMeta[e].label} />
          ))}
          <span className="mono-tag ml-auto hidden text-[10px] md:block">
            Timeline · {firstYear} → {lastYear}
          </span>
        </div>
      </Reveal>

      <div ref={trackRef} className="relative">
        <div className="absolute top-2 bottom-2 left-[7px] w-px bg-edge/80 print-hide" aria-hidden="true" />
        <div
          ref={barRef}
          className="absolute top-2 bottom-2 left-[7px] w-px origin-top bg-gradient-to-b from-signal via-pulse to-amp print-hide"
          style={{ transform: "scaleY(0)" }}
          aria-hidden="true"
        />
        <ol className="space-y-8 md:space-y-10">
          {experience.map((role, i) => (
            <TimelineItem key={role.company} role={role} index={i} />
          ))}
        </ol>
      </div>
    </Section>
  );
}
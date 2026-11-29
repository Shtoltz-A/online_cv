import { BrainCircuit, Code2, Radio } from "lucide-react";
import { Corners, Reveal, Section, SignalMeter } from "@/components/ui";
import { eraMeta, radarAxes, skillGroups, type SkillGroup } from "@/data/resume";
import { useInView } from "@/hooks";

const CX = 170;
const CY = 150;
const R = 105;
const LABEL_R = 118;

function pt(i: number, value: number, radius = R): [number, number] {
  const a = -Math.PI / 2 + (i * Math.PI * 2) / radarAxes.length;
  return [CX + Math.cos(a) * radius * (value / 100), CY + Math.sin(a) * radius * (value / 100)];
}

function poly(values: number[]): string {
  return values.map((v, i) => pt(i, v).map((n) => n.toFixed(1)).join(",")).join(" ");
}

function RadarChart() {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className={inView ? "is-in" : undefined}>
      <svg viewBox="0 0 340 300" className="w-full" role="img" aria-label="Radar chart comparing 2016 telecom-era skills with 2026 AI-era skills">
        {[20, 40, 60, 80, 100].map((ring) => (
          <polygon
            key={ring}
            points={poly(radarAxes.map(() => ring))}
            fill="none"
            stroke={ring === 100 ? "rgba(56,225,255,0.22)" : "rgba(56,225,255,0.09)"}
            strokeWidth="1"
          />
        ))}
        {radarAxes.map((_, i) => {
          const [x, y] = pt(i, 100);
          return <line key={i} x1={CX} y1={CY} x2={x} y2={y} stroke="rgba(56,225,255,0.12)" strokeWidth="1" />;
        })}

        {/* 2016 — telecom era */}
        <g className="radar-poly" style={{ transitionDelay: "150ms" }}>
          <polygon
            points={poly(radarAxes.map((a) => a.then))}
            fill="rgba(255,180,84,0.07)"
            stroke="#ffb454"
            strokeWidth="1.3"
            strokeDasharray="5 4"
          />
        </g>

        {/* 2026 — AI era */}
        <g className="radar-poly" style={{ transitionDelay: "420ms" }}>
          <polygon
            points={poly(radarAxes.map((a) => a.now))}
            fill="rgba(56,225,255,0.15)"
            stroke="#38e1ff"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {radarAxes.map((a, i) => {
            const [x, y] = pt(i, a.now);
            return <circle key={a.label} cx={x} cy={y} r="3" fill="#38e1ff" />;
          })}
        </g>

        {radarAxes.map((a, i) => {
          const angle = -Math.PI / 2 + (i * Math.PI * 2) / radarAxes.length;
          const cos = Math.cos(angle);
          const sin = Math.sin(angle);
          const [x, y] = pt(i, 100, LABEL_R);
          const anchor = cos > 0.25 ? "start" : cos < -0.25 ? "end" : "middle";
          const dy = sin < -0.5 ? -4 : sin > 0.5 ? 10 : 3;
          return (
            <text
              key={a.label}
              x={x}
              y={y + dy}
              textAnchor={anchor}
              fontFamily="IBM Plex Mono, monospace"
              fontSize="9.5"
              letterSpacing="1"
              fill="#94acbb"
            >
              {a.label}
              <tspan x={x} dy="11" fill="#38e1ff" fontWeight="600">
                {a.now}
              </tspan>
            </text>
          );
        })}
      </svg>
    </div>
  );
}

function GroupCard({ group, index }: { group: SkillGroup; index: number }) {
  const [ref, inView] = useInView<HTMLDivElement>();
  const meta = eraMeta[group.id];
  const Icon = group.id === "ai" ? BrainCircuit : group.id === "software" ? Code2 : Radio;
  return (
    <Reveal delay={index * 90}>
      <div ref={ref} className="panel p-6">
        <div className="flex items-center gap-3">
          <span
            className="flex h-9 w-9 items-center justify-center rounded-lg border"
            style={{ color: meta.color, borderColor: `${meta.color}45`, background: `${meta.color}12` }}
          >
            <Icon size={17} />
          </span>
          <div>
            <h3 className="font-display text-base font-bold text-fog">{group.title}</h3>
            <p className="font-mono text-[10.5px] text-dim">{group.blurb}</p>
          </div>
        </div>
        <div className="mt-4">
          {group.skills.map((s, i) => (
            <div key={s.name} className="flex items-center justify-between gap-4 border-b border-edge/40 py-2.5 last:border-0">
              <div className="min-w-0">
                <p className="truncate text-[13.5px] font-semibold text-fog">{s.name}</p>
                <p className="mt-0.5 truncate font-mono text-[10.5px] text-dim">{s.note}</p>
              </div>
              <SignalMeter level={s.level} active={inView} color={meta.color} baseDelay={i * 70} />
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

export default function Skills() {
  return (
    <Section
      id="skills"
      index="03"
      eyebrow="Capabilities"
      title={
        <>
          The stack, <span className="grad-text">measured honestly.</span>
        </>
      }
      lede="Signal strength means production depth, not tutorial count. The radar traces a decade of deliberate re-tooling — telecom fundamentals funding an AI career."
    >
      <div className="grid gap-8 lg:grid-cols-[400px_1fr]">
        <Reveal className="lg:sticky lg:top-24 lg:self-start">
          <div className="hud panel print-hide relative p-6">
            <Corners />
            <div className="flex items-center justify-between">
              <p className="mono-tag text-[10px]">Capability spectrum</p>
              <span className="chip">2016 → 2026</span>
            </div>
            <div className="mt-4">
              <RadarChart />
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="flex items-center gap-2 font-mono text-[10.5px] text-mist">
                <span className="h-2.5 w-2.5 rounded-[3px] bg-signal/80" /> 2026 · AI era
              </span>
              <span className="flex items-center gap-2 font-mono text-[10.5px] text-mist">
                <span className="h-2.5 w-2.5 rounded-[3px] border border-dashed border-amp bg-amp/15" /> 2016 · telecom era
              </span>
            </div>
            <p className="mono-tag mt-3 text-[9px]">Self-assessed · scale 0—100</p>
          </div>
        </Reveal>

        <div className="space-y-5">
          {skillGroups.map((g, i) => (
            <GroupCard key={g.id} group={g} index={i} />
          ))}
        </div>
      </div>
    </Section>
  );
}
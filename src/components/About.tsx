import { ArrowRight, BrainCircuit, Check, Radio, Server, Signal, Zap } from "lucide-react";
import { Corners, EraBadge, Reveal, Section } from "@/components/ui";
import { eraMeta, focusAreas, terminalLines } from "@/data/resume";
import { useInView, useTypedChars } from "@/hooks";

const focusIcons = {
  brain: { Icon: BrainCircuit, color: "#55f28e" },
  server: { Icon: Server, color: "#38e1ff" },
  zap: { Icon: Zap, color: "#ffb454" },
  radio: { Icon: Radio, color: "#c98bff" },
} as const;

function Terminal() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const total = terminalLines.reduce((acc, l) => acc + l.text.length, 0);
  const typed = useTypedChars(total, inView);
  const done = typed >= total;

  let remaining = typed;
  const rendered = terminalLines.map((line) => {
    const take = Math.max(0, Math.min(line.text.length, remaining));
    remaining -= line.text.length;
    return { ...line, shown: line.text.slice(0, take), started: take > 0, complete: take >= line.text.length };
  });
  const activeIdx = rendered.findIndex((l) => l.started && !l.complete);

  return (
    <div ref={ref} className="hud panel print-hide relative overflow-hidden">
      <Corners />
      <div className="flex items-center justify-between border-b border-edge/70 px-5 py-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-alarm/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amp/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-pulse/80" />
        </div>
        <span className="font-mono text-[11px] text-dim">andrii@prod: ~/cv</span>
        <Signal size={13} className="text-signal/70" />
      </div>
      <div className="min-h-[268px] p-5 font-mono text-[12.5px] leading-[1.9]">
        {rendered.map((l, i) =>
          l.started ? (
            <p key={i} className={l.kind === "cmd" ? "text-fog" : "text-mist"}>
              {l.kind === "cmd" && <span className="mr-2 text-pulse">➜</span>}
              {l.kind === "cmd" && <span className="mr-2 text-signal">~</span>}
              {l.shown}
              {activeIdx === i && <span className="cursor-blink ml-0.5 inline-block h-3.5 w-[7px] translate-y-[2px] bg-pulse" />}
            </p>
          ) : null
        )}
        {done && (
          <p className="text-fog">
            <span className="mr-2 text-pulse">➜</span>
            <span className="mr-2 text-signal">~</span>
            <span className="cursor-blink ml-0.5 inline-block h-3.5 w-[7px] translate-y-[2px] bg-pulse" />
          </p>
        )}
      </div>
    </div>
  );
}

export default function About() {
  return (
    <Section
      id="about"
      index="01"
      eyebrow="Profile"
      title={
        <>
          From packet cores to <span className="grad-text">parameter counts.</span>
        </>
      }
    >
      <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div>
          <Reveal>
            <p className="text-[15px] leading-relaxed text-mist">
              I started in the telecom field in 2016 — first running FTTH post-deployment for{" "}
              <span className="text-fog">Orange as head of the post-deployment department</span>, then managing
              radio network deployment projects for Free Mobile at TDF. Same instinct in both seats:{" "}
              <span className="text-fog">script the boring parts</span> — Python and VBA tools for tracking,
              reporting and quality checks that used to eat whole days.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-mist">
              That pulled me into software proper: Python automation at RESONANCE, then since 2021 at{" "}
              <span className="text-fog">Orange France</span>, building the automation modules mobile networks
              run on. And alongside it, I bring LLMs into the engineering workflow itself — enterprise-hosted
              open-source models via API, <span className="text-fog">multi-format advanced RAG</span> over dense
              technical documentation, and agentic tooling like OpenCode to ship better software faster.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <EraBadge color={eraMeta.telecom.color} label="'16 Field · FTTH" />
              <ArrowRight size={13} className="text-dim" />
              <EraBadge color={eraMeta.telecom.color} label="'18 Deployment PM" />
              <ArrowRight size={13} className="text-dim" />
              <EraBadge color={eraMeta.software.color} label="'19 Python × automation" />
              <ArrowRight size={13} className="text-dim" />
              <EraBadge color={eraMeta.ai.color} label="Now · LLM × RAG" />
            </div>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {focusAreas.map((f, i) => {
              const { Icon, color } = focusIcons[f.icon];
              return (
                <Reveal key={f.title} delay={i * 80}>
                  <div className="panel group h-full p-5 transition-colors duration-300 hover:border-signal/40">
                    <span
                      className="flex h-9 w-9 items-center justify-center rounded-lg border transition-transform duration-300 group-hover:scale-110"
                      style={{ color, borderColor: `${color}45`, background: `${color}12` }}
                    >
                      <Icon size={17} />
                    </span>
                    <h3 className="mt-3.5 font-display text-[15px] font-semibold text-fog">{f.title}</h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-mist">{f.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        <div>
          <Reveal delay={120}>
            <Terminal />
          </Reveal>
          <Reveal delay={200}>
            <div className="panel mt-4 p-5">
              <p className="mono-tag text-[10px]">Operating principles</p>
              <ul className="mt-3 space-y-2.5">
                {[
                  "Evals before vibes — measure everything.",
                  "Latency is a feature; uptime is a promise.",
                  "Boring deployments, exciting results.",
                ].map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-[13.5px] text-mist">
                    <Check size={14} className="mt-0.5 shrink-0 text-pulse" strokeWidth={3} />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
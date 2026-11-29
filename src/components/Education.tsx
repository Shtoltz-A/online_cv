import { Award, GraduationCap, Languages, Mic } from "lucide-react";
import { Reveal, Section } from "@/components/ui";
import { certifications, community, education, languages } from "@/data/resume";

export default function Education() {
  return (
    <Section
      id="education"
      index="05"
      eyebrow="Foundations"
      title={
        <>
          Credentials & <span className="grad-text">foundations.</span>
        </>
      }
      lede="Formally trained in communication systems; permanently enrolled in everything that ships."
    >
      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <div className="space-y-4">
            {education.map((e, i) => (
              <Reveal key={e.school} delay={i * 90}>
                <article className="panel flex gap-4 p-6 transition-colors duration-300 hover:border-signal/40">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-signal/40 bg-signal/10 text-signal">
                    <GraduationCap size={18} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="font-display text-base font-bold text-fog">{e.degree}</h3>
                      <span className="font-mono text-[11px] tracking-[0.14em] text-dim">{e.period}</span>
                    </div>
                    <p className="mt-0.5 text-sm font-semibold text-signal">{e.school}</p>
                    <p className="mt-2 text-[13px] leading-relaxed text-mist">{e.detail}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120}>
            <p className="mono-tag mt-8 mb-3 text-[10px]">Certifications</p>
            <div className="panel divide-y divide-edge/50">
              {certifications.map((c) => (
                <div key={c.name} className="flex items-center gap-3.5 p-4">
                  <Award size={16} className="shrink-0 text-amp" />
                  <div className="min-w-0 flex-1">
                    <p className="text-[13.5px] font-semibold leading-snug text-fog">{c.name}</p>
                    <p className="mt-0.5 font-mono text-[10.5px] text-dim">{c.issuer}</p>
                  </div>
                  <span className="chip shrink-0">{c.year}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <div>
          <Reveal delay={80}>
            <div className="panel p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-pulse/40 bg-pulse/10 text-pulse">
                  <Languages size={16} />
                </span>
                <h3 className="font-display text-base font-bold text-fog">Languages</h3>
              </div>
              <div className="mt-4 space-y-3.5">
                {languages.map((l) => (
                  <div key={l.name} className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[13.5px] font-semibold text-fog">{l.name}</p>
                      <p className="font-mono text-[10.5px] text-dim">{l.level}</p>
                    </div>
                    <span className="flex gap-1.5" aria-label={`${l.name}: ${l.level}`}>
                      {[1, 2, 3, 4, 5].map((d) => (
                        <span
                          key={d}
                          className="h-2 w-2 rounded-full"
                          style={{
                            background: d <= l.dots ? "#55f28e" : "rgba(28,50,66,0.9)",
                            boxShadow: d <= l.dots ? "0 0 6px rgba(85,242,142,0.5)" : undefined,
                          }}
                        />
                      ))}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="panel mt-5 p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-wave/40 bg-wave/10 text-wave">
                  <Mic size={16} />
                </span>
                <h3 className="font-display text-base font-bold text-fog">Community & speaking</h3>
              </div>
              <ul className="mt-4 space-y-3.5">
                {community.map((c) => (
                  <li key={c.title} className="border-b border-edge/40 pb-3.5 last:border-0 last:pb-0">
                    <p className="text-[13.5px] font-semibold leading-snug text-fog">{c.title}</p>
                    <p className="mt-1 font-mono text-[10.5px] text-dim">
                      {c.where} · <span className="text-wave">{c.year}</span>
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={220}>
            <blockquote className="panel mt-5 border-l-2 border-l-amp/70 p-6">
              <p className="text-[14px] italic leading-relaxed text-mist">
                “The network taught me that everything fails eventually. AI taught me that everything can
                also learn. My job is making those two truths coexist.”
              </p>
              <p className="mono-tag mt-3 text-[9.5px]">— field notes, 2025</p>
            </blockquote>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
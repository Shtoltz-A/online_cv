import { Quote } from "lucide-react";
import { Corners, Reveal, Section } from "@/components/ui";
import { funnyCards } from "@/data/resume";

const colors = ["#c98bff", "#55f28e"];

export default function Quotes() {
  return (
    <Section
      id="quotes"
      index="06"
      eyebrow="Citations"
      title={
        <>
          Serious, and <span className="grad-text">not so serious.</span>
        </>
      }
      lede="Two quotes that keep the work in perspective — one from a philosopher, one from the machines."
    >
      <div className="grid gap-5 md:grid-cols-2">
        {funnyCards.map((q, i) => {
          const color = colors[i % colors.length];
          return (
            <Reveal key={q.author} delay={i * 90}>
              <figure className="hud panel relative h-full overflow-hidden p-7">
                <Corners />
                <Quote size={22} style={{ color }} className="opacity-70" aria-hidden="true" />
                <blockquote className="mt-4 font-display text-[17px] font-medium italic leading-relaxed text-fog">
                  “{q.quote}”
                </blockquote>
                <figcaption
                  className="mono-tag mt-4 text-[10px]"
                  style={{ color }}
                >
                  — {q.author}
                </figcaption>
              </figure>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

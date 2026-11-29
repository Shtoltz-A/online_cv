import { BrainCircuit, ClipboardList, Code2, Radio, Server } from "lucide-react";
import { Reveal, Section } from "@/components/ui";
import { skillGroups, type SkillGroup, type SkillGroupId } from "@/data/resume";

const groupMeta: Record<SkillGroupId, { color: string; Icon: typeof Code2 }> = {
  ai: { color: "#55f28e", Icon: BrainCircuit },
  backend: { color: "#38e1ff", Icon: Server },
  management: { color: "#ffb454", Icon: ClipboardList },
  telecom: { color: "#c98bff", Icon: Radio },
  frontend: { color: "#8b9bb0", Icon: Code2 },
};

function GroupCard({ group, index }: { group: SkillGroup; index: number }) {
  const { color, Icon } = groupMeta[group.id];
  return (
    <Reveal delay={index * 90}>
      <div className="panel h-full p-6 transition-colors duration-300 hover:border-signal/40">
        <div className="flex items-center gap-3">
          <span
            className="flex h-9 w-9 items-center justify-center rounded-lg border"
            style={{ color, borderColor: `${color}45`, background: `${color}12` }}
          >
            <Icon size={17} />
          </span>
          <h3 className="font-display text-base font-bold text-fog">{group.label}</h3>
        </div>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {group.skills.map((s) => (
            <span key={s} className="chip">{s}</span>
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
          The toolkit, <span className="grad-text">no inflation.</span>
        </>
      }
      lede="The everyday toolkit — an AI practice built on a software engineering base, with telecom domain knowledge underneath."
    >
      <div className="grid gap-5 md:grid-cols-3">
        {skillGroups.map((g, i) => (
          <GroupCard key={g.id} group={g} index={i} />
        ))}
      </div>
    </Section>
  );
}

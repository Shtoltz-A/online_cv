import { useState } from "react";
import { ArrowUp, Check, Copy, Download, Globe, MapPin, Send, Zap } from "lucide-react";
import { Corners, GithubIcon, LinkedinIcon, Reveal, Section } from "@/components/ui";
import { buildVCard, profile } from "@/data/resume";

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      return true;
    } catch {
      return false;
    }
  }
}

function downloadVCard() {
  const blob = new Blob([buildVCard()], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${profile.name.toLowerCase().replace(/\s+/g, "-")}.vcf`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 2000);
}

function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: "" }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!form.name.trim()) er.name = "Tell me who you are.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) er.email = "That email doesn't parse.";
    if (form.message.trim().length < 10) er.message = "Give me at least a sentence (10+ chars).";
    setErrors(er);
    if (Object.keys(er).length) return;
    const subject = encodeURIComponent(`Hello ${profile.firstName} — via your CV site`);
    const body = encodeURIComponent(`Hi ${profile.firstName},\n\n${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const inputCls =
    "w-full rounded-lg border border-edge bg-abyss/70 px-3.5 py-2.5 text-sm text-fog placeholder:text-dim transition-colors focus:border-signal focus:outline-none";

  return (
    <div className="hud panel relative p-6 md:p-7">
      <Corners />
      <div className="flex items-center justify-between gap-3">
        <p className="mono-tag text-[10px]">Send a message</p>
        <span className="chip">via your mail app</span>
      </div>
      <form onSubmit={onSubmit} noValidate className="mt-5 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="cf-name" className="mono-tag mb-1.5 block text-[9.5px]">Name</label>
            <input id="cf-name" type="text" value={form.name} onChange={set("name")} placeholder="Ada Lovelace" className={inputCls} />
            {errors.name && <p className="mt-1 text-xs text-alarm">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="cf-email" className="mono-tag mb-1.5 block text-[9.5px]">Email</label>
            <input id="cf-email" type="email" value={form.email} onChange={set("email")} placeholder="ada@company.com" className={inputCls} />
            {errors.email && <p className="mt-1 text-xs text-alarm">{errors.email}</p>}
          </div>
        </div>
        <div>
          <label htmlFor="cf-msg" className="mono-tag mb-1.5 block text-[9.5px]">Message</label>
          <textarea
            id="cf-msg"
            rows={5}
            value={form.message}
            onChange={set("message")}
            placeholder="We have messy production ML and hard latency budgets…"
            className={`${inputCls} resize-y`}
          />
          {errors.message && <p className="mt-1 text-xs text-alarm">{errors.message}</p>}
        </div>
        <button type="submit" className="btn btn-primary w-full py-3 text-sm">
          <Send size={15} strokeWidth={2.5} /> Open mail draft
        </button>
        {sent && (
          <div className="rounded-lg border border-pulse/40 bg-pulse/10 p-3 text-[13px] leading-relaxed text-pulse" role="status">
            Draft opened in your mail app. If nothing happened, write directly to{" "}
            <span className="font-semibold">{profile.email}</span>.
          </div>
        )}
        <p className="font-mono text-[10px] leading-relaxed text-dim">
          No backend, no tracking — this form composes a draft in your own mail client.
        </p>
      </form>
    </div>
  );
}

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const onCopy = async () => {
    const ok = await copyText(profile.email);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <Section
      id="contact"
      index="07"
      eyebrow="Contact"
      title={
        <>
          Let's build something <span className="grad-text">that thinks.</span>
        </>
      }
      lede="Open to AI engineering roles and consulting projects. Messy production problems especially welcome."
    >
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
        <Reveal>
          <p className="mono-tag text-[10px]">Direct line</p>
          <button
            type="button"
            onClick={onCopy}
            className="group mt-2 flex flex-wrap items-center gap-3 text-left"
            aria-label={`Copy email address ${profile.email}`}
          >
            <span className="break-all font-display text-xl font-bold tracking-tight text-fog transition-colors group-hover:text-signal sm:text-2xl md:text-[1.7rem]">
              {profile.email}
            </span>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-edge text-mist transition-colors group-hover:border-signal/60 group-hover:text-signal">
              {copied ? <Check size={15} className="text-pulse" strokeWidth={3} /> : <Copy size={15} />}
            </span>
          </button>
          <p className="mt-1.5 font-mono text-[10.5px] text-dim" aria-live="polite">
            {copied ? <span className="text-pulse">✓ copied to clipboard</span> : "click to copy — humans only, bots get /dev/null"}
          </p>

          <div className="mt-8 space-y-3.5">
            <p className="flex items-center gap-3 text-sm text-mist">
              <MapPin size={15} className="shrink-0 text-signal" />
              {profile.location} · <span className="font-mono text-xs text-dim">{profile.tzLabel}</span>
            </p>
            <p className="flex items-center gap-3 text-sm text-mist">
              <Zap size={15} className="shrink-0 text-amp" />
              Replies within 24 hours, usually much faster
            </p>
            {profile.website && (
              <a href={profile.website} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-sm text-mist transition-colors hover:text-signal">
                <Globe size={15} className="shrink-0 text-pulse" />
                {profile.website.replace("https://", "")}
              </a>
            )}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-ghost px-5 py-2.5 text-[13px]">
              <GithubIcon size={15} /> GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost px-5 py-2.5 text-[13px]">
              <LinkedinIcon size={15} /> LinkedIn
            </a>
            <button type="button" onClick={downloadVCard} className="btn btn-ghost px-5 py-2.5 text-[13px]">
              <Download size={15} /> Save contact (.vcf)
            </button>
          </div>

          <div className="no-print mt-10 rounded-xl border border-pulse/25 bg-pulse/5 p-5">
            <p className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-pulse">
              <span className="dot-live h-2 w-2 rounded-full bg-pulse" />
              {profile.availability}
            </p>
            <p className="mt-2 text-[13px] leading-relaxed text-mist">
              {profile.availabilityNote}. Best fit: teams putting LLMs or ML into products where downtime
              and latency actually cost money.
            </p>
          </div>
        </Reveal>

        <Reveal delay={120} className="no-print">
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="no-print relative z-10 border-t border-edge/60 py-10">
      <div className="shell flex flex-col items-center justify-between gap-5 md:flex-row">
        <p className="font-mono text-[11px] text-dim">
          © 2026 {profile.name} — {profile.location.split(",")[0]}. All signals reserved.
        </p>
        <p className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-dim">
          React · Vite · Tailwind
          <span className="text-edge">|</span>
          Deployed on
          <svg width="11" height="10" viewBox="0 0 76 65" fill="currentColor" className="text-fog" aria-hidden="true">
            <path d="M37.5274 0L75.0548 65H0L37.5274 0Z" />
          </svg>
          Vercel
        </p>
        <a href="#top" className="btn btn-ghost p-2.5" aria-label="Back to top">
          <ArrowUp size={16} />
        </a>
      </div>
    </footer>
  );
}
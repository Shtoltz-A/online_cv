import { useEffect, useMemo, useRef, useState } from "react";
import { Activity, Download, Menu, X } from "lucide-react";
import { cn } from "@/utils/cn";
import { navSections, profile } from "@/data/resume";
import { useActiveSection } from "@/hooks";
import { GithubIcon, LinkedinIcon } from "@/components/ui";

export default function Nav() {
  const ids = useMemo(() => navSections.map((s) => s.id), []);
  const active = useActiveSection(ids);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      setScrolled(window.scrollY > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="no-print fixed inset-x-0 top-0 z-[80]">
      <div
        className={cn(
          "border-b transition-all duration-500",
          scrolled || open
            ? "border-edge/80 bg-abyss/85 backdrop-blur-xl"
            : "border-transparent bg-transparent"
        )}
      >
        <div className="shell flex h-16 items-center justify-between gap-4">
          <a
            href="#top"
            className="group flex items-center gap-2.5"
            onClick={() => setOpen(false)}
            aria-label="Back to top"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-signal/40 bg-signal/10 text-signal transition-colors group-hover:bg-signal/20">
              <Activity size={16} strokeWidth={2.4} />
            </span>
            <span className="font-mono text-sm font-semibold tracking-tight text-fog">
              andr.ai<span className="text-pulse">.dev</span>
              <span className="cursor-blink ml-0.5 inline-block h-3.5 w-[7px] translate-y-[2px] bg-pulse/90" />
            </span>
          </a>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Sections">
            {navSections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className={cn(
                  "nav-link text-[13px] font-semibold tracking-wide",
                  active === s.id ? "active text-signal" : "text-mist hover:text-fog"
                )}
              >
                {s.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => window.print()}
              className="btn btn-primary hidden px-4 py-2 text-[13px] sm:inline-flex"
            >
              <Download size={14} strokeWidth={2.5} />
              Download CV
            </button>
            <button
              type="button"
              className="btn btn-ghost p-2.5 lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        {/* scroll progress */}
        <div
          ref={barRef}
          className="h-[2px] w-full origin-left bg-gradient-to-r from-signal via-pulse to-amp"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      {/* mobile panel */}
      {open && (
        <div className="card-in fixed inset-x-0 top-[66px] bottom-0 z-[75] overflow-y-auto border-b border-edge bg-abyss/97 backdrop-blur-2xl lg:hidden">
          <nav className="shell flex flex-col gap-1 py-8" aria-label="Mobile sections">
            {navSections.map((s, i) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={() => setOpen(false)}
                className={cn(
                  "card-in flex items-baseline gap-4 rounded-lg px-3 py-3.5 font-display text-2xl font-bold tracking-tight transition-colors",
                  active === s.id ? "text-signal" : "text-fog hover:text-signal"
                )}
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <span className="font-mono text-xs font-normal text-dim">0{i + 1}</span>
                {s.label}
              </a>
            ))}
            <div className="mt-6 flex items-center gap-3 px-3">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  window.print();
                }}
                className="btn btn-primary px-5 py-3 text-sm"
              >
                <Download size={15} /> Download CV
              </button>
              <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-ghost p-3" aria-label="GitHub">
                <GithubIcon size={17} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost p-3" aria-label="LinkedIn">
                <LinkedinIcon size={17} />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
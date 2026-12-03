import Nav from "@/components/Nav";
import Hero, { TechTicker } from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Quotes from "@/components/Quotes";
import Contact, { Footer } from "@/components/Contact";
import { profile } from "@/data/resume";
import { Analytics } from '@vercel/analytics/next';

function Backdrop() {
  return (
    <div className="print-hide pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="glow glow-a" />
      <div className="glow glow-b" />
      <div className="glow glow-c" />
    </div>
  );
}

/* Clean letterhead shown only when printing / saving as PDF. */
function PrintHeader() {
  return (
    <div className="print-only mb-3 flex items-start justify-between gap-6 border-b border-edge pb-4">
      <div>
        <h1 className="font-display text-3xl font-bold">{profile.name}</h1>
        <p className="mt-1 text-sm font-semibold">
          {profile.title} — {profile.subtitle}
        </p>
        <p className="mt-2 font-mono text-[11px]">
          {[profile.email, profile.phone, profile.location].filter(Boolean).join(" · ")}
        </p>
        <p className="font-mono text-[11px]">
          {[profile.website, profile.github, profile.linkedin]
            .filter(Boolean)
            .map((u) => u.replace(/^https?:\/\/(www\.)?/, ""))
            .join(" · ")}
        </p>
      </div>
      <img
        src={profile.photo}
        alt=""
        className="h-32 w-[6.4rem] shrink-0 rounded-lg object-cover object-top"
      />
    </div>
  );
}

export default function App() {
  return (
    <div className="grain relative">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-lg focus:bg-signal focus:px-4 focus:py-2 focus:font-semibold focus:text-abyss"
      >
        Skip to content
      </a>
      <Backdrop />
      <Nav />
      <main className="relative z-10">
        <PrintHeader />
        <Hero />
        <TechTicker />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Quotes />
        <Contact />
      </main>
      <Footer />
      <Analytics />
    </div>
  );
}
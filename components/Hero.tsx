import Image from "next/image";
import { education, jobs, profile } from "@/data/profile";
import HeroVoice from "@/components/HeroVoice";

// The facts a recruiter screens for, on the first screen
const facts = [
  { label: "Now", value: `${jobs[0].title}, ${jobs[0].companyShort ?? jobs[0].company}` },
  { label: "Before", value: `${jobs[1].title}, ${jobs[1].company}` },
  { label: "Degree", value: `${education.degree}, ${education.schoolShort} · ${education.badges.join(", ")}` },
];

// Left, top to bottom: who, what, how to reach them, the proof (each tile opens its evidence), the voice
// demo, then where they work. Right: the portrait.
// On phones a small square portrait sits beside the name, so the name, contact and proof fill the first screen.
export default function Hero() {
  return (
    <section id="top" className="frame grid-12 gap-y-8 pt-8 md:pt-[6vh] pb-16 lg:min-h-[calc(100svh-4rem)] items-start">
      <div className="col-span-12 md:col-span-7 flex flex-col gap-8">
        <div data-enter className="flex items-center gap-4 md:block">
          <Image
            src={profile.avatarPhoto}
            alt=""
            width={160}
            height={160}
            preload
            className="md:hidden size-20 shrink-0 rounded-full object-cover"
          />
          <h1 className="max-md:text-[2rem] max-md:leading-[1.05] md:text-display tracking-[-0.035em] font-medium">
            <span className="block">
              {profile.name}
              <span className="sr-only">,</span>
            </span>
            <span className="block">{profile.title}</span>
          </h1>
        </div>

        <div data-enter style={{ "--i": 1 } as React.CSSProperties}>
          <p className="text-lead max-w-[42ch]">{profile.tagline}</p>
          <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-body">
            <a href={`mailto:${profile.email}`} className="link press">
              Email
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="link press">
              LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="link press">
              GitHub
            </a>
          </p>
        </div>

        {/* Each tile opens the page with its evidence: a rule above it that turns blue on hover, and a chevron */}
        <ul data-enter style={{ "--i": 2 } as React.CSSProperties} className="grid sm:grid-cols-3 gap-x-[var(--gutter)] gap-y-4">
          {profile.highlights.map((h) => (
            <li key={h.href}>
              <a href={h.href} className="press group block h-full border-t border-rule pt-3 transition-colors hover:border-accent">
                <span className="flex items-baseline justify-between gap-2 text-lead tabular">
                  {h.value}
                  {/* A chevron, not an arrow: the first value already has an arrow in it */}
                  <svg
                    aria-hidden
                    viewBox="0 0 16 16"
                    className="size-4 shrink-0 self-center text-muted group-hover:text-accent transition-colors"
                  >
                    <path d="M6 3.5 10.5 8 6 12.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </span>
                <span className="block text-small text-muted mt-1">{h.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div data-enter style={{ "--i": 3 } as React.CSSProperties}>
          <HeroVoice />
        </div>

        <dl data-enter style={{ "--i": 4 } as React.CSSProperties} className="grid sm:grid-cols-3 gap-x-[var(--gutter)] gap-y-5">
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="text-small text-muted">{f.label}</dt>
              <dd className="text-body mt-1">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div
        data-enter
        style={{ "--i": 2 } as React.CSSProperties}
        className="hidden md:block md:col-[8/span_5] md:justify-self-end w-full max-w-[448px]"
      >
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src={profile.heroPhoto}
            alt={profile.name}
            fill
            preload
            sizes="(min-width: 768px) 448px, 0px"
            className="drift object-cover"
          />
        </div>
      </div>
    </section>
  );
}

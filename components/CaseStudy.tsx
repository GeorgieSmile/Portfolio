import type { ReactNode } from "react";
import type { Link } from "@/data/profile";
import { CaseToc } from "@/components/CaseToc";
import { nextCase, prevCase } from "@/lib/cases";

// One piece of work on its own page. The header says where and when it was done, what it is, and what
// it achieved, with its links and stack, the way a job reads on the overview. The sections below hold
// the evidence. From lg the left three columns carry only a small "On this page" index, starting level
// with the first section, so it reads as navigation rather than a second column of content.
export function CaseStudy({
  path,
  context,
  title,
  lead,
  links,
  linkNote,
  tags,
  sections,
  children,
}: {
  // This page's path, for the link to the next piece of work
  path: string;
  // Role, place and dates, e.g. "AI Engineer Intern · Jasmine Technology Solution · Jan – May 2026"
  context: ReactNode;
  title: string;
  lead: ReactNode;
  links?: Link[];
  // Shown instead of links when there is nothing public to link to
  linkNote?: string;
  tags?: string[];
  sections: { id: string; label: string }[];
  children: ReactNode;
}) {
  return (
    <main id="top" className="frame pt-8 md:pt-[6vh] pb-[clamp(56px,6vw,88px)]">
      <div className="grid-12 gap-y-10">
        <header data-enter className="col-span-12 lg:col-[4/span_9] lg:row-[1]">
          <p className="text-body text-muted">{context}</p>
          <h1 className="heading mt-3">{title}</h1>
          {/* Larger type keeps a long line readable: this fills the column at 1280 (about 70 characters a
              line) and stops at about the same length on wider screens */}
          <div className="text-lead text-pretty max-w-[60ch] mt-6">{lead}</div>
          {links && links.length > 0 && (
            <ul className="flex flex-wrap gap-x-8 gap-y-2 mt-6">
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className="link press text-body">
                    {link.label} →
                  </a>
                </li>
              ))}
            </ul>
          )}
          {linkNote && <p className="text-small text-muted mt-6">{linkNote}</p>}
          {tags && <p className="text-small text-muted max-w-[62ch] mt-6">{tags.join(", ")}</p>}
        </header>

        {/* Phones get the index as one row of links under the header (a long page is several screens) */}
        <nav aria-label="On this page" className="lg:hidden col-span-12 -mt-2 text-small">
          <span className="text-muted">On this page: </span>
          {sections.map((s, i) => (
            <span key={s.id} className="whitespace-nowrap">
              {i > 0 && <span aria-hidden className="text-muted"> · </span>}
              <a href={`#${s.id}`} className="link press">
                {s.label}
              </a>
            </span>
          ))}
        </nav>

        {/* From lg the index sits beside the content and stays in view */}
        <aside className="hidden lg:block lg:col-[1/span_3] lg:row-[2] min-w-0 mt-10">
          <div className="sticky top-24">
            <CaseToc items={sections} />
          </div>
        </aside>

        <div className="col-span-12 lg:col-[4/span_9] lg:row-[2] min-w-0 flex flex-col gap-[clamp(64px,7vw,112px)] mt-6 lg:mt-10">
          {children}
          <CaseEnd path={path} />
        </div>
      </div>
    </main>
  );
}

// The way on: the previous and next pieces of work side by side (the first page has no previous, the
// last no next), then back to the overview
function CaseEnd({ path }: { path: string }) {
  const prev = prevCase(path);
  const next = nextCase(path);
  return (
    <nav data-reveal aria-label="More work" className="border-t border-rule pt-8">
      <div className="grid grid-cols-2 gap-x-8">
        {prev && (
          <a href={prev.href} className="press group col-start-1">
            <span className="block text-small text-muted">Previous</span>
            <span className="block text-lead text-pretty group-hover:underline underline-offset-4 decoration-1">← {prev.label}</span>
          </a>
        )}
        {next && (
          <a href={next.href} className="press group col-start-2 text-right">
            <span className="block text-small text-muted">Next</span>
            <span className="block text-lead text-pretty group-hover:underline underline-offset-4 decoration-1">{next.label} →</span>
          </a>
        )}
      </div>
      <a href="/" className="link press text-body inline-block mt-8">
        Back to the overview
      </a>
    </nav>
  );
}

// One section: a plain heading, then its evidence
export function CaseSection({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="flex flex-col gap-10">
      <div data-reveal>
        <h2 className="text-lead font-medium">{title}</h2>
        {intro && <div className="text-body text-muted max-w-[62ch] mt-3">{intro}</div>}
      </div>
      {children}
    </section>
  );
}

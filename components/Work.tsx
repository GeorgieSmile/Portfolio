import { jobs, projects, work, type WorkCard } from "@/data/profile";
import { Section, TextLink } from "@/components/ui";

const sentiment = projects.find((p) => p.title.startsWith("Thai Sentiment"));

const groups: { kind: WorkCard["kind"]; label: string }[] = [
  { kind: "job", label: "Employment" },
  { kind: "project", label: "Projects" },
];

// The context line ends with the dates; "· date" stays on one line, so no dot is left at a line end
// (a dash allows a break even between non-breaking spaces)
function Context({ text }: { text: string }) {
  const i = text.lastIndexOf(" · ");
  return (
    <span className="text-small text-muted">
      {text.slice(0, i)} <span className="whitespace-nowrap">· {text.slice(i + 3)}</span>
    </span>
  );
}

// The first few tools from the job or project the card opens, so the stack is scannable without a click
const stackOf = (href: string) =>
  ([...jobs, ...projects].find((e) => e.caseStudy === href)?.tags ?? []).slice(0, 4);

function Card({ w, i }: { w: WorkCard; i: number }) {
  return (
    <li id={w.anchor} data-reveal style={{ "--i": i % 2 } as React.CSSProperties}>
      {/* Named title first for screen readers; the card shows the context line above the title */}
      <a
        href={w.href}
        aria-label={`${w.title}: ${w.figure.value}, ${w.figure.label}. ${w.context}`}
        className="press group flex h-full flex-col border-t border-rule pt-5 transition-colors hover:border-accent">
        <Context text={w.context} />
        <span className="text-lead mt-2 group-hover:underline underline-offset-4 decoration-1">{w.title}</span>
        <span className="text-body text-muted mt-2 max-w-[52ch]">{w.summary}</span>
        <span className="text-small text-muted mt-3">{stackOf(w.href).join(" · ")}</span>
        {/* Pinned to the bottom, so the numbers and links of the two cards in a row line up */}
        <span className="mt-auto block pt-6">
          <span className="block text-lead tabular">{w.figure.value}</span>
          <span className="block text-small text-muted text-pretty mt-1 max-w-[44ch] min-h-[2.9em]">{w.figure.label}</span>
          <span className="block pt-6 text-body">
            Read more <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span>
          </span>
        </span>
      </a>
    </li>
  );
}

// The overview's main section: one card per piece of work, each with its headline number, opening the page
// with the evidence. Employment first, then projects, as a CV reads, each newest first; with two of each,
// every row of the two-column grid is one kind. It doubles as the CV view.
export default function Work() {
  return (
    <Section id="work" title="Work">
      {/* Old links to #projects and #experience still land here */}
      <span id="projects" aria-hidden />
      <span id="experience" aria-hidden />
      <div className="flex flex-col gap-16">
        {groups.map((g) => (
          <div key={g.kind}>
            <h3 data-reveal className="text-small text-muted uppercase tracking-[0.08em] mb-5">
              {g.label}
            </h3>
            <ul className="grid lg:grid-cols-2 gap-x-[var(--gutter)] gap-y-12">
              {work
                .filter((w) => w.kind === g.kind)
                .map((w, i) => (
                  <Card key={w.href} w={w} i={i} />
                ))}
            </ul>
          </div>
        ))}
      </div>
      {sentiment && (
        // From the project's bullets: WangchanBERTa on about 25,000 labeled Thai sentences, 78% on 3 classes
        <p data-reveal className="mt-12 text-body text-muted max-w-[62ch]">
          Also built: a Thai sentiment analysis web app, with WangchanBERTa fine-tuned on about 25,000 labeled Thai
          sentences (78% accuracy on 3 classes).{" "}
          {sentiment.link && <TextLink href={sentiment.link.href}>GitHub</TextLink>}
        </p>
      )}
    </Section>
  );
}

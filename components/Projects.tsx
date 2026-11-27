import Image from "next/image";
import { projects } from "@/data/profile";
import { Pair, Section, TextLink } from "@/components/ui";
import { ExpandableBullets } from "@/components/ExpandableBullets";
import { ScoreBars } from "@/components/charts";
import { Pipeline } from "@/components/Pipeline";

// Each project reads top to bottom from one left edge, like a job: what it is and what it is for,
// what it scored beside how it works, what it looks like, then what was done (the rest opens on request).
export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="flex flex-col gap-24">
        {projects.map((project) => (
          <article key={project.title} id={project.id} className="flex flex-col gap-12">
            <div data-reveal>
              <h3 className="text-lead">{project.title}</h3>
              <p className="text-body mt-1">
                {project.role && `${project.role} · `}
                <span className="text-muted tabular whitespace-nowrap">{project.date}</span>
                {/* The code link sits by the title, where a reviewer looks for it first */}
                {project.link && (
                  <span className="whitespace-nowrap">
                    <span className="text-muted"> · </span>
                    <TextLink href={project.link.href}>{project.link.label}</TextLink>
                  </span>
                )}
              </p>
              <p className="text-small text-muted mt-2">{project.tags.join(", ")}</p>
              <p className="text-lead max-w-[48ch] mt-6">{project.summary}</p>
            </div>
            {(project.results || project.pipeline) && (
              <Pair>
                {project.results && <ScoreBars stats={project.results} note={project.resultsNote} />}
                {project.pipeline && <Pipeline steps={project.pipeline} label="How it works" />}
              </Pair>
            )}
            {project.screenshots && (
              <div
                data-reveal
                className={
                  project.screenshotsSideBySide
                    ? "grid gap-6 items-start max-w-[871px] sm:[grid-template-columns:var(--cols)]"
                    : "flex flex-col gap-6 max-w-[871px]"
                }
                // Side by side from sm: each column's share follows its image's aspect ratio, so the images end up equally tall
                style={
                  project.screenshotsSideBySide
                    ? ({
                        "--cols": project.screenshots.map((s) => `${(s.width / s.height).toFixed(4)}fr`).join(" "),
                      } as React.CSSProperties)
                    : undefined
                }
              >
                {project.screenshots.map((shot) => (
                  <figure key={shot.src}>
                    {/* Opens at full size: the app's own text is small once scaled to a phone */}
                    <a href={shot.src} target="_blank" rel="noopener noreferrer" className="block">
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        width={shot.width}
                        height={shot.height}
                        sizes="(min-width: 1024px) 871px, 100vw"
                        className="w-full h-auto rounded-md"
                        style={shot.displayWidth ? { maxWidth: shot.displayWidth } : undefined}
                      />
                    </a>
                    <figcaption className="text-small text-muted mt-2">
                      {shot.caption}
                      <span className="sm:hidden"> · Tap to enlarge</span>
                      <span className="hidden sm:inline"> · Click to enlarge</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}
            <div data-reveal>
              <ExpandableBullets items={project.bullets} visible={3} />
              {project.linkNote && <p className="text-small text-muted mt-6">{project.linkNote}</p>}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

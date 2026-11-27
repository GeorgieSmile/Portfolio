import Image from "next/image";
import type { Project } from "@/data/profile";

type Shot = NonNullable<Project["screenshots"]>[number];

// Real screens, each opening at full size (the app's own text is small once scaled to a phone).
// `sideBySide`: one row from sm, each column's share following its image's aspect ratio, so the images
// end up equally tall; stacked on phones.
export function Screenshots({ shots, sideBySide }: { shots: Shot[]; sideBySide?: boolean }) {
  return (
    <div
      data-reveal
      className={
        sideBySide
          ? "grid gap-6 items-start max-w-[871px] sm:[grid-template-columns:var(--cols)]"
          : "flex flex-col gap-6 max-w-[871px]"
      }
      style={
        sideBySide
          ? ({ "--cols": shots.map((s) => `${(s.width / s.height).toFixed(4)}fr`).join(" ") } as React.CSSProperties)
          : undefined
      }
    >
      {shots.map((shot) => (
        <figure key={shot.src}>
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
  );
}

"use client";

import Image from "next/image";
import { useState } from "react";
import type { Project } from "@/data/profile";
import { Lightbox } from "@/components/Lightbox";

type Shot = NonNullable<Project["screenshots"]>[number];

// On phones a tall screenshot (a chat) shows only its top in the page, faded at the cut; the whole
// image is one tap away in the lightbox
const isTall = (s: Shot) => s.height / s.width > 1.6;

// Real screens. Each is a link to the full image, so it works without script; with script the link opens
// the lightbox instead of a new tab. `sideBySide`: one row from sm, each column's share following its
// image's aspect ratio, so the images end up equally tall; stacked on phones.
export function Screenshots({ shots, sideBySide }: { shots: Shot[]; sideBySide?: boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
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
        {shots.map((shot, i) => {
          const tall = isTall(shot);
          return (
            <figure key={shot.src}>
              <a
                href={shot.src}
                onClick={(e) => {
                  e.preventDefault();
                  setOpen(i);
                }}
                className="block cursor-zoom-in"
                aria-label={`Enlarge: ${shot.caption}`}
              >
                <span
                  className={`relative block overflow-hidden rounded-md ${tall ? "max-sm:max-h-[540px]" : ""}`}
                  style={shot.displayWidth ? { maxWidth: shot.displayWidth } : undefined}
                >
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    width={shot.width}
                    height={shot.height}
                    sizes="(min-width: 1024px) 871px, 100vw"
                    className="w-full h-auto"
                  />
                  {tall && (
                    <span
                      aria-hidden
                      className="sm:hidden absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-bg to-transparent"
                    />
                  )}
                </span>
              </a>
              <figcaption className="text-small text-muted mt-2">
                {shot.caption}
                <span className="sm:hidden"> · {tall ? "Tap to see the whole screen" : "Tap to enlarge"}</span>
                <span className="hidden sm:inline"> · Click to enlarge</span>
              </figcaption>
            </figure>
          );
        })}
      </div>
      <Lightbox
        items={shots}
        index={open}
        onIndex={setOpen}
        onClose={() => setOpen(null)}
        label="Enlarged screenshot"
      />
    </>
  );
}

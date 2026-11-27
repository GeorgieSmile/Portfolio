"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export type LightboxItem = {
  src: string;
  alt: string;
  // Shown under the image; the alt text when there is none
  caption?: string;
  // Known size: lets a tall image (a phone screenshot) open at a readable width and scroll
  width?: number;
  height?: number;
};

// A tall image would shrink to unreadable text if fitted to the screen, so it scrolls instead
const isTall = (item: LightboxItem) => !!item.width && !!item.height && item.height / item.width > 1.6;

// One image at a time over the page, on a near-opaque ground. Closes with Esc, the × button or a click
// outside; ‹ › and the arrow keys step through the set. Focus stays inside while open and returns to the
// thumbnail or link that opened it.
export function Lightbox({
  items,
  index,
  onIndex,
  onClose,
  label,
}: {
  items: LightboxItem[];
  // The open item, or null when closed
  index: number | null;
  onIndex: (i: number) => void;
  onClose: () => void;
  // What the dialog holds, e.g. "Enlarged photo" or "Enlarged screenshot"
  label: string;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const isOpen = index !== null;
  const count = items.length;
  // The latest index and callbacks, read by the key handler, so the effect below runs only on open and
  // close (re-running it on every render would move focus back to the close button)
  const latest = useRef({ index, onIndex, onClose });
  latest.current = { index, onIndex, onClose };

  useEffect(() => {
    if (!isOpen) return;
    // Whatever had focus when it opened (the thumbnail or link) gets it back on close
    const opener = document.activeElement as HTMLElement | null;

    const onKey = (e: KeyboardEvent) => {
      // Keep Tab focus inside the dialog
      if (e.key === "Tab" && dialogRef.current) {
        // Only what is shown at this width (the phone and desktop arrows are different buttons)
        const focusable = [
          ...dialogRef.current.querySelectorAll<HTMLElement>("button:not([tabindex='-1']), [data-scroll][tabindex='0']"),
        ].filter((el) => el.offsetParent !== null);
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        // Focus can drop to the page when the focused part goes away (a tall image swapped for the next)
        if (!dialogRef.current.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        } else if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
      const { index: i, onIndex: go, onClose: close } = latest.current;
      if (e.key === "Escape") close();
      if (count > 1 && i !== null && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
        go((i + (e.key === "ArrowLeft" ? count - 1 : 1)) % count);
      }
    };

    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      opener?.focus();
    };
  }, [isOpen, count]);

  if (index === null) return null;
  const item = items[index];
  const tall = isTall(item);
  const step = (by: number) => onIndex((index + by + count) % count);

  return (
    <div
      ref={dialogRef}
      // On phones the image starts below the close button instead of under it
      className="fixed inset-0 z-50 flex items-center justify-center p-4 pt-16 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={label}
    >
      <button
        type="button"
        className="absolute inset-0 bg-bg/[0.98] cursor-zoom-out"
        tabIndex={-1}
        onClick={onClose}
        aria-label={`Close ${label.toLowerCase()}`}
      />

      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        className="press absolute top-4 right-4 z-20 p-3 text-ink bg-surface"
        aria-label="Close"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </button>

      {count > 1 && (
        <>
          <button
            type="button"
            onClick={() => step(-1)}
            // Beside the image from sm; on phones the arrows sit under it instead of over its edges
            className="press max-sm:hidden absolute left-4 z-20 p-3 text-ink bg-surface"
            aria-label="Previous"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            className="press max-sm:hidden absolute right-4 z-20 p-3 text-ink bg-surface"
            aria-label="Next"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </>
      )}

      <div className="relative z-10 w-full max-w-5xl flex flex-col items-center gap-3 pointer-events-none">
        {tall ? (
          // Scrolls inside the dialog at up to its real width, so its own text stays readable
          <div
            data-scroll
            tabIndex={0}
            aria-label="Scroll to see the whole screenshot"
            className="pointer-events-auto h-[62vh] sm:h-[78vh] w-full max-w-[min(100%,var(--w))] overflow-y-auto rounded-md"
            style={{ "--w": `${item.width}px` } as React.CSSProperties}
          >
            <Image src={item.src} alt={item.alt} width={item.width} height={item.height} sizes="645px" className="w-full h-auto" />
          </div>
        ) : (
          <div className="relative w-full h-[70vh] pointer-events-auto">
            <Image src={item.src} alt={item.alt} fill sizes="100vw" className="object-contain" preload />
          </div>
        )}
        <p className="text-small text-ink text-center max-w-2xl px-4">{item.caption ?? item.alt}</p>
        {count > 1 && (
          <div className="pointer-events-auto flex items-center gap-4">
            <button type="button" onClick={() => step(-1)} className="press sm:hidden p-3 text-ink bg-surface" aria-label="Previous">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <p className="text-small text-muted tabular">
              {index + 1} / {count}
            </p>
            <button type="button" onClick={() => step(1)} className="press sm:hidden p-3 text-ink bg-surface" aria-label="Next">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

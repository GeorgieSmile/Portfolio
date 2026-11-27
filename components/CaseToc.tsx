"use client";

import { useEffect, useState } from "react";

// "On this page": small and quiet on a thin line, so it reads as navigation beside the content. The
// section whose top has passed 40% of the viewport is current, the same rule as the main nav.
export function CaseToc({ items }: { items: { id: string; label: string }[] }) {
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        let id: string | null = null;
        for (const item of items) {
          const el = document.getElementById(item.id);
          if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) id = item.id;
        }
        setCurrent(id);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  return (
    <nav aria-label="On this page" className="text-small">
      <p className="text-muted mb-3">On this page</p>
      <ul className="border-l border-rule">
        {items.map((item) => {
          const on = current === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={on ? "location" : undefined}
                // The current item's own edge covers the line in the accent
                className={`press -ml-px flex items-center min-h-8 pl-4 border-l transition-colors ${
                  on ? "border-accent text-ink" : "border-transparent text-muted hover:text-ink"
                }`}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

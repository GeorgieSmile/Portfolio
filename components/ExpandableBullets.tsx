"use client";

import { useEffect, useId, useRef, useState } from "react";
import { BulletList } from "@/components/ui";

// Shows the first `visible` bullets; the toggle sits after the last bullet shown, so once the list is open
// "Show less" is where the reader finished. The rest stay in the HTML (hidden), for search and no-JS readers.
// A single leftover bullet is shown too: a toggle for one line costs as much space as the line.
export function ExpandableBullets({ items, visible }: { items: string[]; visible: number }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const listId = useId();
  const cut = items.length - visible > 1 ? visible : items.length;
  const hidden = items.slice(cut);

  const closing = useRef(false);
  const onToggle = () => {
    closing.current = open;
    setOpen(!open);
  };
  // Closing removes the text above the toggle: once that is laid out, bring the toggle back on screen
  useEffect(() => {
    if (!closing.current) return;
    closing.current = false;
    toggle.current?.scrollIntoView({ block: "nearest" });
  }, [open]);

  return (
    <>
      <BulletList items={items.slice(0, cut)} />
      {hidden.length > 0 && (
        <>
          <div id={listId} hidden={!open}>
            <BulletList items={hidden} className="mt-3" />
          </div>
          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls={listId}
            onClick={onToggle}
            className="press link inline-block mt-3 text-body cursor-pointer select-none"
          >
            {open ? "Show less" : `Show ${hidden.length} more details`}
          </button>
        </>
      )}
    </>
  );
}

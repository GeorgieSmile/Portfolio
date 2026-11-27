import type { PipelineStep } from "@/data/profile";

// A flow read top to bottom at every width, drawn as one rail: a dot per step on a thin line, the step
// and its tool beside it. No boxes, so an 8-step flow stays about half a screen tall. The first step is
// the input; the last is the output and the one accented dot, so the eye lands on the result.
export function Pipeline({ steps, label }: { steps: PipelineStep[]; label: string }) {
  return (
    <figure data-reveal className="max-w-[62ch]">
      <figcaption className="text-body font-medium mb-5">{label}</figcaption>
      <ol className="text-body">
        {steps.map((s, i) => {
          const first = i === 0;
          const last = i === steps.length - 1;
          return (
            <li key={s.step} className="relative grid grid-cols-[0.75rem_4.25rem_minmax(0,1fr)] gap-x-3 pb-5 last:pb-0">
              {/* The line runs from this dot down to the next one */}
              {!last && <span aria-hidden className="absolute left-[5px] top-[calc(0.8em+6px)] bottom-[-0.8em] w-px bg-rule" />}
              <span
                aria-hidden
                className={`relative mt-[calc(0.8em-5px)] size-[11px] rounded-full ${
                  last ? "bg-accent" : first ? "border border-quiet bg-bg" : "bg-quiet"
                }`}
              />
              <span className="text-small text-muted pt-[0.15em]">{first ? "Input" : last ? "Output" : `Step ${i}`}</span>
              <span>
                <span className="block font-medium text-ink">{s.step}</span>
                {s.tool && <span className="block text-small text-muted mt-0.5">{s.tool}</span>}
              </span>
            </li>
          );
        })}
      </ol>
    </figure>
  );
}

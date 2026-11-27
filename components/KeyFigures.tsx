// A few headline numbers, each with what it counts. For work whose result is a scale rather than a score
// compared with a baseline, so there is no chart to draw. The caption is the term and the number its value
// (read once each by screen readers); column-reverse keeps the number on top.
export function KeyFigures({ figures }: { figures: { value: string; label: string }[] }) {
  return (
    <dl data-reveal className="grid sm:grid-cols-2 gap-x-[var(--gutter)] gap-y-8 max-w-[62rem]">
      {figures.map((f) => (
        <div key={f.label} className="flex flex-col-reverse justify-end border-t border-rule pt-4">
          <dt className="text-body text-muted mt-1 max-w-[40ch]">{f.label}</dt>
          <dd className="text-lead tabular">{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}

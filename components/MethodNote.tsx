// How a result was measured, under its chart. The first sentence always shows, because it carries the
// framing a reader must not miss (lower is better, an offline test, the test size); the rest of the method
// opens on request, so a skimmer sees the result and an engineer can still check how it was measured.
export function MethodNote({ text }: { text: string }) {
  const split = text.match(/^(.+?\.)\s+(?=[A-Z])([\s\S]+)$/);
  if (!split) return <p className="text-small text-muted mt-8 max-w-[62ch]">{text}</p>;
  return (
    <div className="text-small text-muted mt-8 max-w-[62ch]">
      <p>{split[1]}</p>
      <details className="group mt-2">
        {/* The triangle turns when open, so it reads as a toggle, not a link to another page */}
        <summary className="press inline-flex items-center gap-1.5 cursor-pointer select-none list-none [&::-webkit-details-marker]:hidden hover:text-ink">
          <span aria-hidden className="inline-block text-[0.7em] transition-transform group-open:rotate-90">
            ▶
          </span>
          <span className="link">How it was measured</span>
        </summary>
        <p className="mt-2">{split[2]}</p>
      </details>
    </div>
  );
}

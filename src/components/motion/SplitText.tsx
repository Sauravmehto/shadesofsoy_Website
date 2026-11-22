/**
 * Word-by-word masked headline reveal, driven purely by CSS (no JS needed to start),
 * so the headline can paint immediately. Screen readers get the plain text.
 */
export function SplitText({
  text,
  className,
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const words = text.split(" ");
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom" aria-hidden="true">
          <span className="split-word inline-block" style={{ animationDelay: `${delay + i * 0.09}s` }}>
            {w}
            {i < words.length - 1 ? " " : ""}
          </span>
        </span>
      ))}
    </span>
  );
}

// Word-by-word dissolve: each word settles from a soft blur, staggered left to right.
export default function DissolveText({
  text,
  duration = 900,
}: {
  text: string;
  duration?: number;
}) {
  const words = text.split(' ');
  const stagger = (duration * 0.55) / words.length;

  return (
    <span aria-label={text}>
      {words.map((w, i) => (
        <span key={i} className="inline">
          <span
            className="dissolve-word"
            style={{ animationDelay: `${Math.round(i * stagger)}ms` }}
          >
            {w}
          </span>
          {i < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </span>
  );
}

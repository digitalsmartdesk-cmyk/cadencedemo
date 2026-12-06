/** The brand motif: 5×5 vertical ticks. `filled` ticks are solid; `nowIdx` is the ochre tick. */
export default function Ticks({ filled = 0, nowIdx = -1 }: { filled?: number; nowIdx?: number }) {
  return (
    <div className="ticks" aria-hidden="true">
      {Array.from({ length: 25 }, (_, k) => (
        <i key={k} className={nowIdx === k ? "now" : k < filled ? "on" : undefined} />
      ))}
    </div>
  );
}

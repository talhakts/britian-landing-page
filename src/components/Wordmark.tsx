import { BRITAIN, OFF_MAP } from "./wordmark-paths";

const GAP = 46;

/** "BRITAIN / OFF MAP" in the lettering from the channel badge. Takes currentColor. */
export function Wordmark({
  className,
  title = "Britain Off Map",
}: {
  className?: string;
  title?: string;
}) {
  return (
    <svg
      className={className}
      viewBox={`0 0 ${BRITAIN.w} ${BRITAIN.h + GAP + OFF_MAP.h}`}
      role="img"
      aria-label={title}
      fill="currentColor"
      fillRule="evenodd"
    >
      <path d={BRITAIN.d} />
      <path d={OFF_MAP.d} transform={`translate(0 ${BRITAIN.h + GAP})`} className="wordmark-second" />
    </svg>
  );
}

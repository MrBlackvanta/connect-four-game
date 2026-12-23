import { columnOf, EMPTY_BOARD, rowOf } from "@/lib";

const frame =
  "M40 1.5h552A38.5 38.5 0 0 1 630.5 40v504a38.5 38.5 0 0 1-38.5 38.5H40A38.5 38.5 0 0 1 1.5 544V40A38.5 38.5 0 0 1 40 1.5Z";

const holes = EMPTY_BOARD.map((_, cell) => {
  const left = 18.5 + 88 * columnOf(cell);
  const middle = 52 + 88 * rowOf(cell);
  return `M${left} ${middle}a33.5 33.5 0 1 0 67 0a33.5 33.5 0 1 0-67 0Z`;
}).join("");

export default function BoardLayer({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 632 584"
      fillRule="evenodd"
      strokeWidth="3"
      aria-hidden="true"
      className={`absolute inset-0 size-full overflow-visible stroke-black ${className}`}
    >
      <path d={frame + holes} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

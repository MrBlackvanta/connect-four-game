export default function Logo(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="58"
      height="61"
      viewBox="0 0 58 61"
      aria-hidden="true"
      {...props}
    >
      <g className="fill-black">
        <circle cx="13" cy="13" r="13" />
        <circle cx="45" cy="13" r="13" />
        <circle cx="13" cy="45" r="13" />
        <circle cx="45" cy="45" r="13" />
        <circle cx="13" cy="16" r="13" />
        <circle cx="45" cy="16" r="13" />
        <circle cx="13" cy="48" r="13" />
        <circle cx="45" cy="48" r="13" />
      </g>
      <g className="fill-red">
        <circle cx="13" cy="13" r="10" />
        <circle cx="45" cy="45" r="10" />
      </g>
      <g className="fill-yellow">
        <circle cx="45" cy="13" r="10" />
        <circle cx="13" cy="45" r="10" />
      </g>
    </svg>
  );
}

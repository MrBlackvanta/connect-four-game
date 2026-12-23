const outline =
  "M89.7 3.87a21.5 21.5 0 0 1 16.61-.03l75.96 31.65a21.5 21.5 0 0 1 13.23 19.84V132a21.5 21.5 0 0 1-21.5 21.5H23A21.5 21.5 0 0 1 1.5 132V55.28a21.5 21.5 0 0 1 13.16-19.82Z";

export default function TurnBackground(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="197"
      height="165"
      viewBox="0 0 197 165"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <g strokeWidth="3" className="stroke-black">
        <path d={outline} transform="translate(0 10)" className="fill-black" />
        <path d={outline} />
      </g>
    </svg>
  );
}

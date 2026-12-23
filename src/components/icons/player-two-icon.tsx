export default function PlayerTwoIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="54"
      height="59"
      viewBox="0 0 54 59"
      aria-hidden="true"
      {...props}
    >
      <circle cx="27" cy="27" r="27" className="fill-black" />
      <circle cx="27" cy="32" r="27" className="fill-black" />
      <circle cx="27" cy="27" r="24" className="fill-yellow" />
      <path
        d="M24.75 17v6M14.75 17v6M35 25.75a12 12 0 0 1-24 0"
        fill="none"
        strokeWidth="3"
        className="stroke-black"
      />
    </svg>
  );
}

export default function PlayerOneIcon(props: React.SVGProps<SVGSVGElement>) {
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
      <circle cx="27" cy="27" r="24" className="fill-red" />
      <path
        d="M29.25 17v6M39.25 17v6M19 25.75a12 12 0 0 0 24 0"
        fill="none"
        strokeWidth="3"
        className="stroke-black"
      />
    </svg>
  );
}

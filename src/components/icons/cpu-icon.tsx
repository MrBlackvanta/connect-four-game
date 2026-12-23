export default function CpuIcon(props: React.SVGProps<SVGSVGElement>) {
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
        d="M29.5 18.5h6M18.5 18.5h6M15 25.5h24"
        fill="none"
        strokeWidth="3"
        className="stroke-black"
      />
    </svg>
  );
}

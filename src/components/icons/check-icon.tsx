export default function CheckIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="70"
      height="75"
      viewBox="0 0 70 75"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <circle cx="35" cy="35" r="35" />
      <circle cx="35" cy="40" r="35" />
      <circle cx="35" cy="35" r="32" className="fill-red" />
      <path
        d="m20 34.582 10.264 10.264L50.11 25"
        fill="none"
        className="stroke-white"
        strokeWidth="3"
      />
    </svg>
  );
}

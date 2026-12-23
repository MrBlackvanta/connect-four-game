export default function PlayerVsCpuIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="82"
      height="46"
      viewBox="0 0 82 46"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <circle cx="59" cy="23" r="23" />
      <circle cx="59" cy="23" r="20" className="fill-red" />
      <circle cx="23" cy="23" r="23" />
      <circle cx="23" cy="23" r="20" className="fill-red" />
      <path
        d="M61.083 15.917h5M51.917 15.917h5M49 21.75h20M19.042 14.667v5M27.375 14.667v5M13 21.958a10 10 0 0 0 20 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
      />
    </svg>
  );
}

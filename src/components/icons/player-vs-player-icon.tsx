export default function PlayerVsPlayerIcon(
  props: React.SVGProps<SVGSVGElement>,
) {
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
      <circle cx="59" cy="23" r="20" className="fill-yellow" />
      <circle cx="23" cy="23" r="23" />
      <circle cx="23" cy="23" r="20" className="fill-yellow" />
      <path
        d="M60.875 14.667v5M69.208 14.667v5M52.333 21.958a10 10 0 0 0 20 0M24.875 14.667v5M33.208 14.667v5M16.333 21.958a10 10 0 0 0 20 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
      />
    </svg>
  );
}

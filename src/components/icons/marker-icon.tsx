const outline =
  "M18.916 34.273a6.5 6.5 0 0 0 3.877-1.271l11.068-8.173a6.5 6.5 0 0 0 2.639-5.229V13A6.5 6.5 0 0 0 30 6.5H8A6.5 6.5 0 0 0 1.5 13v6.616a6.5 6.5 0 0 0 2.613 5.21l10.932 8.157a6.5 6.5 0 0 0 3.871 1.29Z";

export default function MarkerIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="38"
      height="36"
      viewBox="0 0 38 36"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <g strokeWidth="3" className="stroke-black">
        <path d={outline} transform="translate(0 -5)" className="fill-black" />
        <path d={outline} />
      </g>
    </svg>
  );
}

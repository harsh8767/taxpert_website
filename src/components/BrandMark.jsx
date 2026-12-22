const BrandMark = ({ size = 36 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 36 36"
    fill="none"
    aria-hidden="true"
    className="shrink-0"
  >
    <rect
      width="36"
      height="36"
      rx="18"
      fill="#0a1b2e"
      stroke="#e6ad78"
      strokeOpacity="0.72"
      strokeWidth="1"
    />
    <path
      d="M11 12.5H25M18 12.5V25M14.5 25H21.5"
      stroke="#f7f3eb"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <circle cx="24.5" cy="24.5" r="1.6" fill="#d77b36" />
  </svg>
);

export default BrandMark;

function BrandMark({ size = 32 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="8" fill="#4E6E58" />
      <rect
        x="0.5"
        y="0.5"
        width="31"
        height="31"
        rx="7.5"
        stroke="#E8DEC8"
        strokeOpacity="0.35"
      />
      <path
        d="M9 22V10H15.2C17.9 10 19.6 11.5 19.6 14C19.6 16.5 17.9 18 15.2 18H12V22H9Z"
        fill="#FAF7F0"
      />
      <rect x="20.5" y="18.5" width="4" height="3.5" rx="1" fill="#E8DEC8" />
    </svg>
  );
}

export default BrandMark;

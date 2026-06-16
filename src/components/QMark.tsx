type Props = { className?: string; size?: number };

// QUANTCO monogram — architectural square "Q" with a precise diagonal cut
export function QMark({ className = "", size = 28 }: Props) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      aria-hidden="true"
    >
      <rect x="6" y="6" width="52" height="52" />
      <line x1="38" y1="38" x2="60" y2="60" />
    </svg>
  );
}

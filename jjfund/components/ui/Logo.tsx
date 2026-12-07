export default function Logo({ size = 36 }: { size?: number }) {
  // Bridge mark, retinted for the paper/ink/accent theme (Dec 2026 feedback).
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" role="img" aria-label="Avenor Nexus" fill="none">
      <rect x="1" y="1" width="46" height="46" rx="11" stroke="#17130b" strokeWidth="1.5" />
      <path d="M8 31c6-14 26-14 32 0" stroke="#1e3fd6" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="8" cy="31" r="3.2" fill="#1e3fd6" />
      <circle cx="40" cy="31" r="3.2" fill="#17130b" />
      <path d="M24 12v8M20 16h8" stroke="#17130b" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

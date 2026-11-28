// Decorative illustration: a boom lift with a height ruler.
export default function BoomLift() {
  const marks = [5, 10, 15, 20];
  return (
    <svg viewBox="0 0 480 420" role="img" aria-label="Boom lift raised to working height beside a height ruler" className="lift">
      <line x1="60" y1="390" x2="60" y2="40" stroke="currentColor" strokeWidth="2" />
      {marks.map((m) => (
        <g key={m} transform={`translate(0 ${390 - m * 17})`}>
          <line x1="60" y1="0" x2="76" y2="0" stroke="currentColor" strokeWidth="2" />
          <text x="82" y="5" fontSize="15" fill="currentColor">{m} m</text>
        </g>
      ))}
      <line x1="60" y1="103" x2="382" y2="103" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6" opacity="0.6" />
      <line x1="40" y1="390" x2="470" y2="390" stroke="currentColor" strokeWidth="2" />
      {/* chassis and wheels */}
      <rect x="130" y="322" width="200" height="34" rx="6" fill="#12222e" />
      <circle cx="170" cy="366" r="24" fill="#12222e" />
      <circle cx="290" cy="366" r="24" fill="#12222e" />
      <circle cx="170" cy="366" r="9" fill="#f2f3ee" />
      <circle cx="290" cy="366" r="9" fill="#f2f3ee" />
      {/* turret and boom */}
      <rect x="178" y="298" width="104" height="26" rx="4" fill="#f5b800" />
      <line x1="226" y1="304" x2="400" y2="116" stroke="#f5b800" strokeWidth="18" />
      <line x1="226" y1="304" x2="400" y2="116" stroke="#12222e" strokeWidth="3" opacity="0.35" />
      {/* platform basket */}
      <rect x="378" y="122" width="70" height="8" fill="#12222e" />
      <path d="M382 122 V84 H444 V122 M382 103 H444" fill="none" stroke="#12222e" strokeWidth="3" />
      <circle cx="400" cy="116" r="6" fill="#f2f3ee" stroke="#12222e" strokeWidth="3" />
    </svg>
  );
}

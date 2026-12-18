import React from "react";

export const WallPaintingIllustration: React.FC<{ className?: string }> = ({
  className = "w-full h-auto",
}) => {
  return (
    <svg viewBox="0 0 300 220" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="150" cy="110" r="95" fill="#FDF8F3" />
      {/* Wall Structure */}
      <rect x="50" y="60" width="200" height="100" rx="12" fill="#FFFDF9" stroke="#E6E1D6" strokeWidth="3" />
      {/* Painted Mural Art */}
      <path d="M65 140C90 110 130 150 160 120C190 90 220 130 235 110" stroke="#3B6244" strokeWidth="6" strokeLinecap="round" />
      <circle cx="120" cy="95" r="14" fill="#D97706" />
      <circle cx="190" cy="110" r="10" fill="#5B8C67" />
      {/* Paint Roller & Brush */}
      <rect x="180" y="140" width="14" height="24" rx="4" fill="#D97706" />
      <path d="M187 164V185" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
      {/* Wall area tag */}
      <rect x="80" y="170" width="140" height="24" rx="8" fill="#FFFDF9" stroke="#78350F" strokeWidth="2" />
      <text x="150" y="186" fill="#78350F" fontSize="11" fontWeight="bold" textAnchor="middle">
        Wall Painting: 450 sq.ft
      </text>
    </svg>
  );
};

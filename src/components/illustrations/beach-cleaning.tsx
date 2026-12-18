import React from "react";

export const BeachCleaningIllustration: React.FC<{ className?: string }> = ({
  className = "w-full h-auto",
}) => {
  return (
    <svg viewBox="0 0 300 220" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="150" cy="110" r="95" fill="#FEF3C7" opacity="0.6" />
      {/* Sandy Shore */}
      <path d="M30 140C100 130 200 150 270 135V200H30V140Z" fill="#F3EFE6" />
      {/* Ocean waves */}
      <path d="M30 110C90 100 180 120 270 105" stroke="#3B6244" strokeWidth="4" strokeLinecap="round" opacity="0.4" />
      {/* Segregated Bins */}
      <rect x="90" y="110" width="32" height="48" rx="8" fill="#3B6244" />
      <rect x="134" y="110" width="32" height="48" rx="8" fill="#D97706" />
      <rect x="178" y="110" width="32" height="48" rx="8" fill="#78350F" />
      {/* Labels */}
      <circle cx="106" cy="126" r="6" fill="#E8F0E9" />
      <circle cx="150" cy="126" r="6" fill="#FEF3C7" />
      <circle cx="194" cy="126" r="6" fill="#FFFDF9" />
      {/* Clean Beach Tag */}
      <rect x="85" y="170" width="130" height="24" rx="8" fill="#FFFDF9" stroke="#3B6244" strokeWidth="2" />
      <text x="150" y="186" fill="#3B6244" fontSize="11" fontWeight="bold" textAnchor="middle">
        Waste Accumulation Audit
      </text>
    </svg>
  );
};

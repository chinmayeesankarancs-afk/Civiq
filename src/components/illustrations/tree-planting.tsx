import React from "react";

export const TreePlantingIllustration: React.FC<{ className?: string }> = ({
  className = "w-full h-auto",
}) => {
  return (
    <svg viewBox="0 0 300 220" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="150" cy="110" r="95" fill="#E8F0E9" />
      <path d="M40 160C90 145 210 145 260 160V190H40V160Z" fill="#78350F" opacity="0.2" />
      {/* Tree trunk */}
      <path d="M150 165V90" stroke="#78350F" strokeWidth="8" strokeLinecap="round" />
      {/* Foliage */}
      <circle cx="150" cy="70" r="35" fill="#3B6244" />
      <circle cx="130" cy="80" r="25" fill="#5B8C67" />
      <circle cx="170" cy="80" r="24" fill="#4E775A" />
      <circle cx="150" cy="50" r="22" fill="#88B04B" />
      {/* Spacing indicator box */}
      <rect x="90" y="150" width="120" height="24" rx="8" fill="#FFFDF9" stroke="#D97706" strokeWidth="2" />
      <text x="150" y="166" fill="#78350F" fontSize="11" fontWeight="bold" textAnchor="middle">
        350 sq.ft Open Space
      </text>
    </svg>
  );
};

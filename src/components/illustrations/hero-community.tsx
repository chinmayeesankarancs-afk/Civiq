import React from "react";

export const HeroCommunityIllustration: React.FC<{ className?: string }> = ({
  className = "w-full h-auto",
}) => {
  return (
    <svg
      viewBox="0 0 600 450"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Background Soft Sun & Hills */}
      <circle cx="480" cy="120" r="80" fill="#FEF3C7" opacity="0.8" />
      <path
        d="M-20 380C120 330 250 360 380 320C480 290 550 310 620 280V450H-20V380Z"
        fill="#E8F0E9"
      />
      <path
        d="M-20 400C150 370 280 410 420 370C520 340 570 360 620 350V450H-20V400Z"
        fill="#3B6244"
        opacity="0.15"
      />

      {/* Central Garden Box / Ground */}
      <rect
        x="100"
        y="300"
        width="400"
        height="80"
        rx="24"
        fill="#FFFDF9"
        stroke="#E6E1D6"
        strokeWidth="3"
      />
      <rect
        x="115"
        y="315"
        width="370"
        height="50"
        rx="16"
        fill="#78350F"
        opacity="0.12"
      />

      {/* Sprouting Saplings / Trees */}
      <g id="plants">
        {/* Plant 1 */}
        <path
          d="M180 330V240"
          stroke="#3B6244"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M180 270C150 250 140 220 180 220C220 220 210 250 180 270Z"
          fill="#3B6244"
        />
        <path
          d="M180 290C210 270 230 240 180 240C140 240 150 270 180 290Z"
          fill="#5B8C67"
        />

        {/* Tree 2 Center */}
        <path
          d="M300 330V190"
          stroke="#78350F"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <circle cx="300" cy="170" r="55" fill="#3B6244" />
        <circle cx="270" cy="185" r="40" fill="#5B8C67" />
        <circle cx="330" cy="180" r="38" fill="#4E775A" />
        <circle cx="300" cy="140" r="32" fill="#88B04B" />

        {/* Plant 3 Right */}
        <path
          d="M420 330V250"
          stroke="#3B6244"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M420 280C390 260 380 230 420 230C460 230 450 260 420 280Z"
          fill="#D97706"
        />
        <path
          d="M420 295C450 275 470 245 420 245C380 245 390 275 420 295Z"
          fill="#3B6244"
        />
      </g>

      {/* Volunteer 1 (Left - Watering Plant) */}
      <g id="volunteer-left">
        {/* Head */}
        <circle cx="130" cy="180" r="18" fill="#78350F" />
        {/* Body */}
        <path
          d="M110 240C110 210 150 210 150 240V310H110V240Z"
          fill="#D97706"
          rx="10"
        />
        {/* Watering Can */}
        <rect x="150" y="240" width="30" height="24" rx="6" fill="#3B6244" />
        <path
          d="M180 245L200 235"
          stroke="#3B6244"
          strokeWidth="4"
          strokeLinecap="round"
        />
        {/* Water drops */}
        <circle cx="204" cy="245" r="2.5" fill="#3B6244" />
        <circle cx="202" cy="255" r="2.5" fill="#3B6244" />
        <circle cx="207" cy="265" r="2.5" fill="#3B6244" />
      </g>

      {/* Volunteer 2 (Right - Planting / Checking Audit) */}
      <g id="volunteer-right">
        {/* Head */}
        <circle cx="470" cy="175" r="18" fill="#5C3D2E" />
        {/* Body */}
        <path
          d="M450 235C450 205 490 205 490 235V305H450V235Z"
          fill="#3B6244"
        />
        {/* Digital Audit Clipboard */}
        <rect
          x="425"
          y="220"
          width="32"
          height="44"
          rx="6"
          fill="#FFFDF9"
          stroke="#D97706"
          strokeWidth="3"
        />
        <line
          x1="432"
          y1="232"
          x2="449"
          y2="232"
          stroke="#78350F"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <line
          x1="432"
          y1="242"
          x2="445"
          y2="242"
          stroke="#3B6244"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <line
          x1="432"
          y1="252"
          x2="447"
          y2="252"
          stroke="#D97706"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>

      {/* Floating Impact Badges / Sparkles */}
      <g id="sparkles">
        <circle cx="230" cy="130" r="12" fill="#FEF3C7" />
        <path d="M230 122V138M222 130H238" stroke="#D97706" strokeWidth="2" />

        <circle cx="390" cy="110" r="16" fill="#E8F0E9" />
        <path
          d="M384 110L388 114L396 106"
          stroke="#3B6244"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
};

import React from "react";

// Small illustrated avatars for NGO cards — warm hand-drawn style
export const NgoIllustration: React.FC<{ ngoId: string; className?: string }> = ({
  ngoId,
  className = "w-full h-full",
}) => {
  const illustrations: Record<string, React.ReactNode> = {
    "ngo-1": ( // GreenEarth Trust — People planting trees
      <svg viewBox="0 0 100 100" fill="none" className={className}>
        <rect width="100" height="100" rx="20" fill="#E8EEDC" />
        <path d="M0 68C30 60 70 65 100 60V100H0V68Z" fill="#C5D9C4" />
        <path d="M0 80C30 74 70 78 100 74V100H0V80Z" fill="#3E5B47" opacity="0.2" />
        {/* Big tree */}
        <path d="M52 78V44" stroke="#8B6340" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="52" cy="34" rx="18" ry="16" fill="#3E5B47" />
        <ellipse cx="40" cy="42" rx="13" ry="11" fill="#5E9468" />
        <ellipse cx="64" cy="40" rx="12" ry="10" fill="#4A7A56" />
        {/* Person 1 planting */}
        <circle cx="26" cy="56" r="7" fill="#C49067" />
        <path d="M19 56C19 50 33 50 33 56" fill="#5C3D1E" />
        <path d="M16 80C16 68 36 68 36 80" fill="#D97B4A" />
        <path d="M16 72C11 68 10 63 12 61" stroke="#C49067" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M12 61V54" stroke="#8B6340" strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="12" cy="52" rx="4" ry="3.5" fill="#6DB87A" />
        {/* Person 2 */}
        <circle cx="74" cy="54" r="7" fill="#7D5335" />
        <path d="M67 54C67 48 81 48 81 54" fill="#3D2010" />
        <path d="M64 80C64 66 84 66 84 80" fill="#3E5B47" />
      </svg>
    ),
    "ngo-2": ( // Hope Foundation — Children learning
      <svg viewBox="0 0 100 100" fill="none" className={className}>
        <rect width="100" height="100" rx="20" fill="#F5EED8" />
        <path d="M0 72C30 66 70 70 100 66V100H0V72Z" fill="#E8EEDC" />
        <circle cx="80" cy="22" r="12" fill="#DFA84B" opacity="0.8" />
        {/* Child 1 */}
        <circle cx="30" cy="48" r="8" fill="#C49067" />
        <path d="M23 48C23 42 37 42 37 48" fill="#5C3D1E" />
        <path d="M20 76C20 62 40 62 40 76" fill="#D97B4A" />
        {/* Child 2 */}
        <circle cx="52" cy="44" r="9" fill="#7D5335" />
        <path d="M43 44C43 36 61 36 61 44" fill="#3D2010" />
        <path d="M38 76C38 58 66 58 66 76" fill="#3E5B47" />
        {/* Child 3 */}
        <circle cx="72" cy="50" r="7.5" fill="#C49067" />
        <path d="M65 50C65 44 79 44 79 50" fill="#5C3D1E" />
        <path d="M62 76C62 64 82 64 82 76" fill="#DFA84B" />
        {/* Book */}
        <rect x="38" y="60" width="24" height="16" rx="3" fill="#FAF6EC" stroke="#DFA84B" strokeWidth="1.5" />
        <line x1="50" y1="60" x2="50" y2="76" stroke="#DFA84B" strokeWidth="1.5" />
      </svg>
    ),
    "ngo-3": ( // Care & Share — Elderly care
      <svg viewBox="0 0 100 100" fill="none" className={className}>
        <rect width="100" height="100" rx="20" fill="#FAF6EC" />
        <path d="M0 70C30 64 70 68 100 64V100H0V70Z" fill="#E8EEDC" />
        {/* House */}
        <rect x="28" y="36" width="44" height="36" rx="6" fill="#FAF6EC" stroke="#E5DCB8" strokeWidth="2" />
        <path d="M22 36L50 18L78 36" fill="#D76B4D" opacity="0.75" />
        <rect x="42" y="52" width="16" height="20" rx="3" fill="#E5DCB8" />
        <rect x="32" y="44" width="12" height="10" rx="2" fill="#E8EEDC" />
        <rect x="56" y="44" width="12" height="10" rx="2" fill="#E8EEDC" />
        {/* Elderly person with carer */}
        <circle cx="38" cy="60" r="6" fill="#C49067" />
        <path d="M32 80C32 70 44 70 44 80" fill="#7D5335" opacity="0.7" />
        <circle cx="62" cy="58" r="6.5" fill="#7D5335" />
        <path d="M56 80C56 68 68 68 68 80" fill="#3E5B47" />
        {/* Heart */}
        <path d="M46 42C46 38 50 36 50 42C50 36 54 38 54 42C54 47 50 50 50 50C50 50 46 47 46 42Z" fill="#D76B4D" />
      </svg>
    ),
    "ngo-4": ( // Bright Future NSS — School & Education
      <svg viewBox="0 0 100 100" fill="none" className={className}>
        <rect width="100" height="100" rx="20" fill="#E8EEDC" />
        <path d="M0 72C30 66 70 70 100 66V100H0V72Z" fill="#FAF6EC" />
        {/* School building */}
        <rect x="20" y="38" width="60" height="40" rx="6" fill="#FAF6EC" stroke="#E5DCB8" strokeWidth="2" />
        <path d="M14 38L50 18L86 38" fill="#3E5B47" opacity="0.8" />
        <rect x="42" y="56" width="16" height="22" rx="3" fill="#E5DCB8" />
        <rect x="26" y="46" width="14" height="10" rx="2" fill="#E8EEDC" />
        <rect x="60" y="46" width="14" height="10" rx="2" fill="#E8EEDC" />
        {/* Flag */}
        <path d="M50 18V10" stroke="#8B6340" strokeWidth="2" strokeLinecap="round" />
        <path d="M50 10L60 13L50 16" fill="#DFA84B" />
        {/* Kids outside */}
        <circle cx="22" cy="72" r="5.5" fill="#C49067" />
        <path d="M17 84C17 76 27 76 27 84" fill="#D97B4A" />
        <circle cx="78" cy="72" r="5.5" fill="#7D5335" />
        <path d="M73 84C73 76 83 76 83 84" fill="#3E5B47" />
      </svg>
    ),
    "ngo-5": ( // Helping Hands CSR — Community gathering
      <svg viewBox="0 0 100 100" fill="none" className={className}>
        <rect width="100" height="100" rx="20" fill="#F5EED8" />
        <path d="M0 68C30 62 70 66 100 62V100H0V68Z" fill="#E8EEDC" />
        {/* Tree */}
        <path d="M50 78V50" stroke="#8B6340" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="50" cy="40" rx="16" ry="14" fill="#3E5B47" />
        <ellipse cx="40" cy="47" rx="11" ry="9" fill="#5E9468" />
        <ellipse cx="60" cy="45" rx="10" ry="8" fill="#4A7A56" />
        {/* Person 1 */}
        <circle cx="24" cy="56" r="7" fill="#7D5335" />
        <path d="M17 56C17 50 31 50 31 56" fill="#3D2010" />
        <path d="M14 80C14 66 34 66 34 80" fill="#3E5B47" />
        {/* Person 2 */}
        <circle cx="76" cy="54" r="7" fill="#C49067" />
        <path d="M69 54C69 48 83 48 83 54" fill="#5C3D1E" />
        <path d="M66 80C66 66 86 66 86 80" fill="#DFA84B" />
        {/* Hands joined in center */}
        <path d="M34 72C38 68 46 68 50 72" stroke="#C49067" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M66 72C62 68 54 68 50 72" stroke="#7D5335" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
  };

  return <>{illustrations[ngoId] || illustrations["ngo-1"]}</>;
};

// Location type illustrations — hand-drawn warm style matching reference
export const LocationIllustration: React.FC<{ type: string; className?: string }> = ({
  type,
  className = "w-full h-full",
}) => {
  if (type === "beach") {
    return (
      <svg viewBox="0 0 160 100" fill="none" className={className}>
        <rect width="160" height="100" fill="#E8F4F8" />
        {/* Sky gradient */}
        <path d="M0 0H160V60H0Z" fill="#D4EAF5" />
        {/* Sun */}
        <circle cx="130" cy="22" r="14" fill="#F5D87A" opacity="0.9" />
        {/* Ocean */}
        <path d="M0 52C30 46 70 52 110 46C130 43 148 48 160 44V100H0V52Z" fill="#7BB8D4" opacity="0.6" />
        <path d="M0 58C30 52 70 58 110 52C130 49 148 54 160 50V100H0V58Z" fill="#5A9EC4" opacity="0.4" />
        {/* Wave lines */}
        <path d="M10 54C30 50 50 56 70 52C90 48 110 54 130 50" stroke="#FAF6EC" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
        {/* Sandy shore */}
        <path d="M0 68C40 62 100 66 160 62V100H0V68Z" fill="#F0E4C0" />
        <path d="M0 78C40 74 100 76 160 74V100H0V78Z" fill="#E8D8A8" />
        {/* Palm tree */}
        <path d="M128 80V48" stroke="#8B6340" strokeWidth="4" strokeLinecap="round" />
        <path d="M128 48C114 38 108 44 104 48" stroke="#4A7A56" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M128 48C142 38 148 44 152 48" stroke="#4A7A56" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <path d="M128 48C128 34 132 28 128 22" stroke="#4A7A56" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <ellipse cx="104" cy="50" rx="8" ry="5" fill="#5E9468" opacity="0.8" />
        <ellipse cx="152" cy="50" rx="8" ry="5" fill="#5E9468" opacity="0.8" />
        <ellipse cx="128" cy="24" rx="6" ry="4" fill="#5E9468" opacity="0.8" />
        {/* Person cleaning */}
        <circle cx="42" cy="66" r="6.5" fill="#C49067" />
        <path d="M36 66C36 60 48 60 48 66" fill="#5C3D1E" />
        <path d="M34 84C34 74 50 74 50 84" fill="#D97B4A" />
        <path d="M34 76C28 72 26 68 28 66" stroke="#C49067" strokeWidth="2" strokeLinecap="round" />
        {/* Waste bins */}
        <rect x="60" y="72" width="10" height="14" rx="2.5" fill="#3E5B47" />
        <rect x="74" y="72" width="10" height="14" rx="2.5" fill="#DFA84B" />
        <rect x="88" y="72" width="10" height="14" rx="2.5" fill="#D76B4D" />
      </svg>
    );
  }
  if (type === "old_age_home") {
    return (
      <svg viewBox="0 0 160 100" fill="none" className={className}>
        <rect width="160" height="100" fill="#FDF6EC" />
        <path d="M0 72C40 64 100 68 160 64V100H0V72Z" fill="#E8EEDC" />
        <path d="M0 84C40 78 100 82 160 78V100H0V84Z" fill="#C5D9C4" opacity="0.5" />
        {/* House */}
        <rect x="32" y="32" width="96" height="52" rx="8" fill="#FAF6EC" stroke="#E5DCB8" strokeWidth="2.5" />
        <path d="M24 32L80 10L136 32" fill="#D76B4D" opacity="0.75" />
        <rect x="66" y="54" width="28" height="30" rx="4" fill="#E5DCB8" />
        <rect x="40" y="44" width="20" height="16" rx="3" fill="#E8EEDC" stroke="#E5DCB8" strokeWidth="1" />
        <rect x="100" y="44" width="20" height="16" rx="3" fill="#E8EEDC" stroke="#E5DCB8" strokeWidth="1" />
        {/* Chimney */}
        <rect x="100" y="14" width="10" height="18" rx="2" fill="#C49067" />
        {/* Garden trees */}
        <path d="M18" y1="88" x2="18" y2="62" stroke="#8B6340" strokeWidth="4" strokeLinecap="round" />
        <path d="M18 88V62" stroke="#8B6340" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="18" cy="54" rx="14" ry="12" fill="#3E5B47" />
        <ellipse cx="10" cy="60" rx="9" ry="8" fill="#5E9468" />
        <path d="M142 88V64" stroke="#8B6340" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="142" cy="56" rx="12" ry="10" fill="#4A7A56" />
        {/* Elderly person + carer outside */}
        <circle cx="50" cy="76" r="5.5" fill="#C49067" />
        <path d="M45 88C45 80 55 80 55 88" fill="#7D5335" opacity="0.7" />
        <circle cx="66" cy="74" r="5.5" fill="#7D5335" />
        <path d="M61 88C61 78 71 78 71 88" fill="#3E5B47" />
        {/* Walking cane */}
        <path d="M45 82C42 80 40 76 41 74" stroke="#8B6340" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === "orphanage") {
    return (
      <svg viewBox="0 0 160 100" fill="none" className={className}>
        <rect width="160" height="100" fill="#F5EED8" />
        <path d="M0 70C40 62 100 66 160 62V100H0V70Z" fill="#E8EEDC" />
        <path d="M0 82C40 76 100 80 160 76V100H0V82Z" fill="#C5D9C4" opacity="0.4" />
        {/* Building */}
        <rect x="28" y="30" width="104" height="54" rx="8" fill="#FAF6EC" stroke="#E5DCB8" strokeWidth="2.5" />
        <path d="M20 30L80 10L140 30" fill="#3E5B47" opacity="0.75" />
        <rect x="66" y="54" width="28" height="30" rx="4" fill="#E5DCB8" />
        <rect x="36" y="42" width="22" height="16" rx="3" fill="#E8EEDC" stroke="#E5DCB8" strokeWidth="1" />
        <rect x="102" y="42" width="22" height="16" rx="3" fill="#E8EEDC" stroke="#E5DCB8" strokeWidth="1" />
        {/* Star on roof */}
        <path d="M80 10L82 16H88L83 20L85 26L80 22L75 26L77 20L72 16H78Z" fill="#DFA84B" opacity="0.9" />
        {/* Children playing */}
        <circle cx="36" cy="74" r="5.5" fill="#C49067" />
        <path d="M31 86C31 78 41 78 41 86" fill="#D97B4A" />
        <circle cx="52" cy="72" r="5.5" fill="#7D5335" />
        <path d="M47 86C47 78 57 78 57 86" fill="#3E5B47" />
        <circle cx="108" cy="74" r="5.5" fill="#C49067" />
        <path d="M103 86C103 78 113 78 113 86" fill="#DFA84B" />
        {/* Ball */}
        <circle cx="80" cy="80" r="5" fill="#D76B4D" opacity="0.8" />
        <path d="M76 78C78 76 82 76 84 78" stroke="#FAF6EC" strokeWidth="1" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === "park") {
    return (
      <svg viewBox="0 0 160 100" fill="none" className={className}>
        <rect width="160" height="100" fill="#E8EEDC" />
        <circle cx="130" cy="20" r="16" fill="#F5EED8" opacity="0.9" />
        <path d="M0 68C50 58 110 64 160 58V100H0V68Z" fill="#3E5B47" opacity="0.18" />
        <path d="M0 76C50 68 110 72 160 68V100H0V76Z" fill="#F5EED8" />
        {/* Big center tree */}
        <path d="M80 82V46" stroke="#8B6340" strokeWidth="6" strokeLinecap="round" />
        <ellipse cx="80" cy="32" rx="24" ry="20" fill="#3E5B47" />
        <ellipse cx="64" cy="42" rx="16" ry="13" fill="#5E9468" />
        <ellipse cx="96" cy="40" rx="15" ry="12" fill="#4A7A56" />
        <ellipse cx="80" cy="22" rx="14" ry="11" fill="#6DB87A" />
        {/* Left tree */}
        <path d="M28" y1="82" x2="28" y2="56" stroke="#8B6340" strokeWidth="5" strokeLinecap="round" />
        <path d="M28 82V56" stroke="#8B6340" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="28" cy="46" rx="18" ry="15" fill="#3E5B47" />
        <ellipse cx="18" cy="54" rx="12" ry="10" fill="#5E9468" />
        {/* Right tree */}
        <path d="M132 82V58" stroke="#8B6340" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="132" cy="48" rx="16" ry="14" fill="#4A7A56" />
        <ellipse cx="142" cy="55" rx="10" ry="9" fill="#5E9468" />
        {/* People in park */}
        <circle cx="50" cy="72" r="5.5" fill="#C49067" />
        <path d="M45 84C45 76 55 76 55 84" fill="#D97B4A" />
        <circle cx="110" cy="70" r="5.5" fill="#7D5335" />
        <path d="M105 84C105 76 115 76 115 84" fill="#3E5B47" />
        {/* Bench */}
        <rect x="68" y="78" width="24" height="4" rx="2" fill="#8B6340" />
        <rect x="70" y="78" width="3" height="6" rx="1" fill="#8B6340" />
        <rect x="89" y="78" width="3" height="6" rx="1" fill="#8B6340" />
      </svg>
    );
  }
  // School / Institution / Default
  return (
    <svg viewBox="0 0 160 100" fill="none" className={className}>
      <rect width="160" height="100" fill="#EEF4E8" />
      <path d="M0 72C40 64 100 68 160 64V100H0V72Z" fill="#FAF6EC" />
      <path d="M0 84C40 78 100 82 160 78V100H0V84Z" fill="#C5D9C4" opacity="0.4" />
      {/* School building */}
      <rect x="22" y="30" width="116" height="54" rx="8" fill="#FAF6EC" stroke="#E5DCB8" strokeWidth="2.5" />
      <path d="M14 30L80 8L146 30" fill="#3E5B47" opacity="0.8" />
      <rect x="66" y="54" width="28" height="30" rx="4" fill="#E5DCB8" />
      <rect x="30" y="42" width="24" height="16" rx="3" fill="#E8EEDC" stroke="#E5DCB8" strokeWidth="1" />
      <rect x="106" y="42" width="24" height="16" rx="3" fill="#E8EEDC" stroke="#E5DCB8" strokeWidth="1" />
      {/* Bell tower */}
      <rect x="72" y="12" width="16" height="18" rx="2" fill="#FAF6EC" stroke="#E5DCB8" strokeWidth="1.5" />
      <circle cx="80" cy="20" r="4" fill="#DFA84B" />
      {/* Flag */}
      <path d="M80 8V2" stroke="#8B6340" strokeWidth="2" strokeLinecap="round" />
      <path d="M80 2L90 4.5L80 7" fill="#D76B4D" opacity="0.8" />
      {/* Trees flanking */}
      <path d="M14 88V66" stroke="#8B6340" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="14" cy="58" rx="13" ry="11" fill="#3E5B47" />
      <path d="M146 88V68" stroke="#8B6340" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="146" cy="60" rx="12" ry="10" fill="#4A7A56" />
      {/* Students */}
      <circle cx="40" cy="76" r="5.5" fill="#C49067" />
      <path d="M35 88C35 80 45 80 45 88" fill="#D97B4A" />
      <circle cx="120" cy="76" r="5.5" fill="#7D5335" />
      <path d="M115 88C115 80 125 80 125 88" fill="#3E5B47" />
    </svg>
  );
};

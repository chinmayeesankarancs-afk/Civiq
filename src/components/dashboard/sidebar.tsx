"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sprout, Home, Users, MapPin, ClipboardList, User, Settings } from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Home", icon: Home },
  { href: "/ngos", label: "NGOs", icon: Users },
  { href: "/locations", label: "Locations", icon: MapPin },
  { href: "/audits", label: "Audits", icon: ClipboardList },
  { href: "/profile", label: "Profile", icon: User },
  { href: "/settings", label: "Settings", icon: Settings },
];

// Hand-drawn illustration banner for the bottom of the sidebar — matches reference style
const SidebarCommunityIllustration = () => (
  <svg viewBox="0 0 140 110" fill="none" className="w-full h-auto">
    {/* Sky */}
    <rect width="140" height="110" rx="12" fill="#2C3F31" />
    {/* Ground hills */}
    <path d="M0 78C25 68 55 74 80 70C105 66 125 72 140 68V110H0V78Z" fill="#3E5B47" />
    <path d="M0 88C30 82 70 86 110 82C125 80 135 84 140 82V110H0V88Z" fill="#2A4033" />
    {/* Big tree left */}
    <path d="M28 90V62" stroke="#8B6340" strokeWidth="4" strokeLinecap="round" />
    <ellipse cx="28" cy="52" rx="16" ry="14" fill="#4A7A56" />
    <ellipse cx="20" cy="58" rx="11" ry="10" fill="#5E9468" />
    <ellipse cx="36" cy="56" rx="10" ry="9" fill="#3E6B4A" />
    {/* Small tree right */}
    <path d="M112" y1="90" x2="112" y2="68" stroke="#8B6340" strokeWidth="3" strokeLinecap="round" />
    <path d="M112 90V68" stroke="#8B6340" strokeWidth="3" strokeLinecap="round" />
    <ellipse cx="112" cy="60" rx="13" ry="11" fill="#4A7A56" />
    <ellipse cx="106" cy="65" rx="9" ry="8" fill="#5E9468" />
    {/* Person 1 — woman with sapling */}
    <circle cx="60" cy="62" r="7" fill="#C49067" />
    {/* hair */}
    <path d="M53 62C53 56 67 56 67 62" fill="#5C3D1E" />
    {/* body/dress */}
    <path d="M50 90C50 76 70 76 70 90" fill="#D97B4A" />
    {/* arms */}
    <path d="M50 78C44 74 42 70 44 68" stroke="#C49067" strokeWidth="2.5" strokeLinecap="round" />
    {/* sapling in hand */}
    <path d="M44 68V60" stroke="#8B6340" strokeWidth="2" strokeLinecap="round" />
    <ellipse cx="44" cy="57" rx="5" ry="4" fill="#6DB87A" />
    {/* Person 2 — man standing */}
    <circle cx="85" cy="60" r="7" fill="#7D5335" />
    {/* hair */}
    <path d="M78 60C78 54 92 54 92 60" fill="#3D2010" />
    {/* body */}
    <path d="M75 90C75 74 95 74 95 90" fill="#3E5B47" />
    {/* arms raised */}
    <path d="M75 78C69 72 68 66 70 64" stroke="#7D5335" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M95 78C101 72 102 66 100 64" stroke="#7D5335" strokeWidth="2.5" strokeLinecap="round" />
    {/* Small plants on ground */}
    <path d="M48 90V84" stroke="#8B6340" strokeWidth="1.5" strokeLinecap="round" />
    <ellipse cx="48" cy="82" rx="4" ry="3" fill="#6DB87A" />
    <path d="M100 90V85" stroke="#8B6340" strokeWidth="1.5" strokeLinecap="round" />
    <ellipse cx="100" cy="83" rx="3" ry="2.5" fill="#6DB87A" />
    {/* Stars/sparkles */}
    <circle cx="130" cy="20" r="2" fill="#DFA84B" opacity="0.8" />
    <circle cx="15" cy="25" r="1.5" fill="#DFA84B" opacity="0.6" />
    <circle cx="70" cy="15" r="1.5" fill="#FAF6EC" opacity="0.5" />
  </svg>
);

export const Sidebar: React.FC<{ className?: string }> = ({ className = "" }) => {
  const pathname = usePathname();

  return (
    <aside
      className={`w-60 shrink-0 flex flex-col bg-[#3E5B47] dark:bg-[#203125] text-[#FAF6EC] border-r border-[#324838] min-h-screen ${className}`}
    >
      {/* Top Logo */}
      <div className="px-5 py-6 border-b border-[#4E6E57] dark:border-[#2C3F31]">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-2xl bg-[#FAF6EC] text-[#3E5B47] flex items-center justify-center shadow-md transition-transform group-hover:scale-105">
            <Sprout className="w-6 h-6 text-[#3E5B47]" />
          </div>
          <div>
            <span className="font-poppins text-lg font-bold text-[#FAF6EC] tracking-tight block leading-tight">
              CIVIQ
            </span>
            <span className="text-[10px] text-[#C5D9C4] font-medium tracking-wide">
              Community Compass
            </span>
          </div>
        </Link>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 px-3 py-5 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href ||
            (item.href !== "/dashboard" && pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all duration-200 ${
                isActive
                  ? "bg-[#DFA84B] text-[#1E281F] shadow-md scale-[1.02]"
                  : "text-[#D2DFD5] hover:bg-[#4E6E57]/60 hover:text-[#FAF6EC]"
              }`}
            >
              <Icon
                className={`w-4 h-4 shrink-0 ${
                  isActive ? "text-[#1E281F]" : "text-[#C5D9C4]"
                }`}
              />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Illustration Banner */}
      <div className="p-4 pt-0">
        <div className="bg-[#314838] dark:bg-[#1A281E] rounded-3xl p-3 border border-[#486751] dark:border-[#2B3E30] text-center space-y-2">
          <SidebarCommunityIllustration />
          <p className="font-poppins text-[10.5px] italic text-[#D2DFD5] leading-tight">
            Together for a better tomorrow 🌱
          </p>
        </div>
      </div>
    </aside>
  );
};

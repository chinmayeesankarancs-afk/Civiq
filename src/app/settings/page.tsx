"use client";

import React, { useState, useEffect } from "react";
import { DashboardShell } from "@/components/dashboard/shell";
import { useTheme } from "@/context/ThemeContext";
import { Shield, Globe, Eye, EyeOff, CheckCircle2, User, Sliders, Bell, Trash2, ArrowLeft } from "lucide-react";

// ── Reusable Toggle ──────────────────────────────────────────────────────────
function Toggle({
  value,
  onChange,
  ariaLabel,
}: {
  value: boolean;
  onChange: (v: boolean) => void;
  ariaLabel?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!value)}
      className={`w-12 h-6 rounded-full relative focus:outline-none transition-colors duration-200 cursor-pointer ${
        value ? "bg-[#3E5B47] dark:bg-[#557D5F]" : "bg-[#E5DCB8] dark:bg-[#324838]"
      }`}
      role="switch"
      aria-checked={value}
      aria-label={ariaLabel}
    >
      <span
        className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
          value ? "translate-x-6" : "translate-x-0.5"
        }`}
      />
    </button>
  );
}

// ── Settings Page (Matching Frame 6 of Reference Image) ──────────────────────
export default function SettingsPage() {
  const { theme, toggleTheme } = useTheme();

  // Text size: small (14), medium (16), large (18)
  const [textSize, setTextSize] = useState<"small" | "medium" | "large">("medium");
  const [dataSharing, setDataSharing] = useState(true);
  const [language, setLanguage] = useState("English");

  // Username / password
  const [username, setUsername] = useState("volunteer01");
  const [draftUsername, setDraftUsername] = useState("volunteer01");
  const [editingUsername, setEditingUsername] = useState(false);

  const [currentPw, setCurrentPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [editingPw, setEditingPw] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  useEffect(() => {
    if (typeof document !== "undefined") {
      const px = textSize === "small" ? 14 : textSize === "medium" ? 16 : 18;
      document.documentElement.style.fontSize = `${px}px`;
    }
  }, [textSize]);

  const handleSaveUsername = () => {
    if (!draftUsername.trim()) return;
    setUsername(draftUsername.trim());
    setEditingUsername(false);
    showToast("Username updated successfully!");
  };

  const handleSavePassword = () => {
    if (!newPw) return;
    setCurrentPw("");
    setNewPw("");
    setEditingPw(false);
    showToast("Password updated successfully!");
  };

  return (
    <DashboardShell title="Settings" greeting="Manage your CIVIQ preferences">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-6 right-6 z-50 bg-[#3E5B47] text-white px-4 py-2.5 rounded-2xl shadow-2xl flex items-center gap-2 text-xs font-bold animate-in slide-in-from-top duration-200">
          <CheckCircle2 className="w-4 h-4 text-[#F5EED8]" />
          {toastMessage}
        </div>
      )}

      <div className="max-w-2xl space-y-6">

        {/* ── 1. Account Settings Card (Frame 6) ── */}
        <div className="bg-[#FAF6EC] dark:bg-[#233428] border border-[#E5DCB8] dark:border-[#324838] rounded-3xl p-6 shadow-warm space-y-5">
          <h3 className="font-poppins text-base font-bold text-[#2C241B] dark:text-[#EFEADB]">
            Account Settings
          </h3>

          {/* Username Row */}
          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#F6F2E8] dark:bg-[#1C2C20] border border-[#E5DCB8] dark:border-[#324838]">
            <div>
              <span className="text-[10px] font-bold text-[#8E8170] uppercase block">Username</span>
              {editingUsername ? (
                <input
                  type="text"
                  value={draftUsername}
                  onChange={(e) => setDraftUsername(e.target.value)}
                  className="bg-[#FAF6EC] dark:bg-[#233428] border border-[#E5DCB8] dark:border-[#324838] rounded-xl px-2.5 py-1 text-xs font-bold text-[#2C241B] dark:text-[#EFEADB] mt-1 focus:outline-none"
                  autoFocus
                />
              ) : (
                <span className="text-xs font-bold text-[#2C241B] dark:text-[#EFEADB]">{username}</span>
              )}
            </div>

            {editingUsername ? (
              <button
                type="button"
                onClick={handleSaveUsername}
                className="px-4 py-1.5 rounded-xl bg-[#3E5B47] text-white text-xs font-bold shadow-sm"
              >
                Save
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setEditingUsername(true)}
                className="px-4 py-1.5 rounded-xl bg-[#F5EED8] dark:bg-[#2C3F31] border border-[#E5DCB8] dark:border-[#324838] text-xs font-bold text-[#7D5335] dark:text-[#E8B65A] hover:bg-[#E5DCB8] transition-colors cursor-pointer"
              >
                Change
              </button>
            )}
          </div>

          {/* Password Row */}
          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#F6F2E8] dark:bg-[#1C2C20] border border-[#E5DCB8] dark:border-[#324838]">
            <div>
              <span className="text-[10px] font-bold text-[#8E8170] uppercase block">Password</span>
              {editingPw ? (
                <input
                  type={showPw ? "text" : "password"}
                  value={newPw}
                  onChange={(e) => setNewPw(e.target.value)}
                  placeholder="New password"
                  className="bg-[#FAF6EC] dark:bg-[#233428] border border-[#E5DCB8] dark:border-[#324838] rounded-xl px-2.5 py-1 text-xs font-bold text-[#2C241B] dark:text-[#EFEADB] mt-1 focus:outline-none"
                  autoFocus
                />
              ) : (
                <span className="text-xs font-bold text-[#2C241B] dark:text-[#EFEADB]">••••••••</span>
              )}
            </div>

            {editingPw ? (
              <button
                type="button"
                onClick={handleSavePassword}
                className="px-4 py-1.5 rounded-xl bg-[#3E5B47] text-white text-xs font-bold shadow-sm"
              >
                Save
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setEditingPw(true)}
                className="px-4 py-1.5 rounded-xl bg-[#F5EED8] dark:bg-[#2C3F31] border border-[#E5DCB8] dark:border-[#324838] text-xs font-bold text-[#7D5335] dark:text-[#E8B65A] hover:bg-[#E5DCB8] transition-colors cursor-pointer"
              >
                Change
              </button>
            )}
          </div>
        </div>

        {/* ── 2. Display Settings Card (Frame 6) ── */}
        <div className="bg-[#FAF6EC] dark:bg-[#233428] border border-[#E5DCB8] dark:border-[#324838] rounded-3xl p-6 shadow-warm space-y-5">
          <h3 className="font-poppins text-base font-bold text-[#2C241B] dark:text-[#EFEADB]">
            Display Settings
          </h3>

          {/* Text Size Pills */}
          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#F6F2E8] dark:bg-[#1C2C20] border border-[#E5DCB8] dark:border-[#324838]">
            <span className="text-xs font-bold text-[#6B5E4F] dark:text-[#B2C4B5]">Text Size</span>
            <div className="flex items-center gap-1.5 bg-[#FAF6EC] dark:bg-[#233428] p-1 rounded-2xl border border-[#E5DCB8] dark:border-[#324838]">
              {(["small", "medium", "large"] as const).map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setTextSize(size)}
                  className={`px-3.5 py-1 rounded-xl text-xs font-bold capitalize transition-all cursor-pointer ${
                    textSize === size
                      ? "bg-[#3E5B47] text-white shadow-sm"
                      : "text-[#6B5E4F] dark:text-[#B2C4B5] hover:bg-[#E5DCB8]"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Language Selector */}
          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#F6F2E8] dark:bg-[#1C2C20] border border-[#E5DCB8] dark:border-[#324838]">
            <span className="text-xs font-bold text-[#6B5E4F] dark:text-[#B2C4B5]">Language</span>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="bg-[#FAF6EC] dark:bg-[#233428] border border-[#E5DCB8] dark:border-[#324838] rounded-xl px-3 py-1.5 text-xs font-bold text-[#2C241B] dark:text-[#EFEADB] focus:outline-none"
            >
              <option value="English">English ▾</option>
              <option value="Tamil">Tamil (தமிழ்)</option>
              <option value="Hindi">Hindi (हिंदी)</option>
            </select>
          </div>
        </div>

        {/* ── 3. Data Sharing Card (Frame 6) ── */}
        <div className="bg-[#FAF6EC] dark:bg-[#233428] border border-[#E5DCB8] dark:border-[#324838] rounded-3xl p-6 shadow-warm space-y-4">
          <h3 className="font-poppins text-base font-bold text-[#2C241B] dark:text-[#EFEADB]">
            Data Sharing
          </h3>

          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#F6F2E8] dark:bg-[#1C2C20] border border-[#E5DCB8] dark:border-[#324838]">
            <span className="text-xs font-medium text-[#6B5E4F] dark:text-[#B2C4B5] max-w-sm">
              Allow anonymous data sharing for better community impact.
            </span>
            <Toggle
              value={dataSharing}
              onChange={(v) => {
                setDataSharing(v);
                showToast(v ? "Data sharing enabled" : "Data sharing disabled");
              }}
              ariaLabel="Toggle anonymous data sharing"
            />
          </div>
        </div>

        {/* ── 4. Delete Account Red Button (Frame 6) ── */}
        <div className="pt-2">
          <button
            type="button"
            className="w-full py-3.5 rounded-2xl bg-[#D76B4D] hover:bg-[#C55739] text-white font-bold text-xs shadow-warm transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Trash2 className="w-4 h-4" /> Delete Account
          </button>
        </div>

      </div>
    </DashboardShell>
  );
}

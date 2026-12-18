"use client";

import React from "react";
import { Sidebar } from "@/components/dashboard/sidebar";
import { User, PlusCircle, Sun, Moon } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/context/ThemeContext";

interface DashboardShellProps {
  children: React.ReactNode;
  title: string;
  greeting?: string;
}

export const DashboardShell: React.FC<DashboardShellProps> = ({
  children,
  title,
  greeting,
}) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="flex min-h-screen bg-[#F6F2E8] dark:bg-[#17231A] text-[#2C241B] dark:text-[#EFEADB]">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Header */}
        <header className="sticky top-0 z-40 bg-[#F6F2E8]/95 dark:bg-[#17231A]/95 backdrop-blur-md border-b border-[#E5DCB8] dark:border-[#324838] px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="font-poppins text-2xl font-bold text-[#2C241B] dark:text-[#EFEADB] tracking-tight">
              {title}
            </h1>
            {greeting && (
              <p className="text-xs font-semibold text-[#6B5E4F] dark:text-[#B2C4B5] mt-0.5">
                {greeting}
              </p>
            )}
          </div>

          <div className="flex items-center gap-3">
            <Link href="/audit">
              <Button
                size="sm"
                className="shadow-warm text-xs bg-[#3E5B47] hover:bg-[#2F4737] text-[#FAF6EC] border-0 rounded-2xl px-4 py-2 font-bold"
              >
                <PlusCircle className="w-4 h-4 mr-1.5" />
                Start New Audit
              </Button>
            </Link>

            {/* Theme Switcher Pill */}
            <button
              type="button"
              onClick={toggleTheme}
              className="w-10 h-10 rounded-2xl bg-[#FAF6EC] dark:bg-[#233428] border border-[#E5DCB8] dark:border-[#324838] flex items-center justify-center hover:bg-[#F2ECDC] dark:hover:bg-[#2C3F31] transition-colors shadow-sm cursor-pointer"
              title={theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
            >
              {theme === "light" ? (
                <Moon className="w-4 h-4 text-[#6B5E4F]" />
              ) : (
                <Sun className="w-4 h-4 text-[#E8B65A]" />
              )}
            </button>

            {/* User Profile Avatar */}
            <Link href="/profile">
              <div className="w-10 h-10 rounded-2xl bg-[#DFA84B] border border-[#C59035] flex items-center justify-center cursor-pointer hover:scale-105 transition-transform shadow-sm">
                <User className="w-5 h-5 text-[#1E281F]" />
              </div>
            </Link>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 p-8 space-y-6 bg-[#F6F2E8] dark:bg-[#17231A]">
          {children}
        </main>
      </div>
    </div>
  );
};

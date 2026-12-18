"use client";

import React from "react";
import Link from "next/link";
import { DashboardShell } from "@/components/dashboard/shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LocationIllustration } from "@/components/illustrations/ngo-illustrations";
import { useDemo } from "@/context/DemoContext";
import { ArrowRight, MapPin, Trees, Users, ClipboardList, Activity } from "lucide-react";

const COMMUNITY_NEEDS = [
  { label: "Waste Management", pct: 32, color: "#D76B4D" },
  { label: "Greenery", pct: 24, color: "#3E5B47" },
  { label: "Accessibility", pct: 18, color: "#DFA84B" },
  { label: "Infrastructure", pct: 15, color: "#7D5335" },
  { label: "Public Facilities", pct: 11, color: "#E09A3E" },
];

const MONTHLY_ACTIVITY = [
  { month: "Jan", cleanups: 40, trees: 25, awareness: 15 },
  { month: "Feb", cleanups: 30, trees: 45, awareness: 20 },
  { month: "Mar", cleanups: 55, trees: 35, awareness: 30 },
  { month: "Apr", cleanups: 45, trees: 60, awareness: 25 },
  { month: "May", cleanups: 70, trees: 50, awareness: 40 },
  { month: "Jun", cleanups: 60, trees: 75, awareness: 45 },
];

export default function DashboardPage() {
  const { audits, locations, ngos } = useDemo();

  const avgScore = Math.round(
    audits.reduce((s, a) => s + (a.betterRecommendation?.impactScore ?? a.suitabilityScore), 0) /
      Math.max(audits.length, 1)
  );

  return (
    <DashboardShell title="Dashboard" greeting="Welcome back, Volunteer! 👋">
      
      {/* ── 1. Community Overview Metric Cards ── */}
      <section className="space-y-3">
        <h2 className="font-poppins text-base font-bold text-[#2C241B] dark:text-[#EFEADB]">
          Community Overview
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1: Locations Visited */}
          <div className="bg-[#F5EED8] dark:bg-[#2A3B2E] border border-[#E5DCB8] dark:border-[#38503D] rounded-3xl p-5 shadow-warm flex items-center justify-between">
            <div className="space-y-1">
              <p className="font-poppins text-4xl font-extrabold text-[#2C241B] dark:text-[#EFEADB]">
                {locations.length}
              </p>
              <p className="text-xs font-bold text-[#6B5E4F] dark:text-[#B2C4B5] uppercase tracking-wider">
                Locations Visited
              </p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-[#E5DCB8]/60 dark:bg-[#1D2A20] flex items-center justify-center shrink-0">
              <MapPin className="w-6 h-6 text-[#7D5335] dark:text-[#DFA84B]" />
            </div>
          </div>

          {/* Card 2: Partner NGOs */}
          <div className="bg-[#FAF6EC] dark:bg-[#25372A] border border-[#E5DCB8] dark:border-[#38503D] rounded-3xl p-5 shadow-warm flex items-center justify-between">
            <div className="space-y-1">
              <p className="font-poppins text-4xl font-extrabold text-[#3E5B47] dark:text-[#E8B65A]">
                {ngos.length}
              </p>
              <p className="text-xs font-bold text-[#6B5E4F] dark:text-[#B2C4B5] uppercase tracking-wider">
                Partner NGOs
              </p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-[#E8EEDC] dark:bg-[#1D2A20] flex items-center justify-center shrink-0">
              <Users className="w-6 h-6 text-[#3E5B47] dark:text-[#6BA07A]" />
            </div>
          </div>

          {/* Card 3: Audits Completed */}
          <div className="bg-[#E8EEDC] dark:bg-[#203225] border border-[#D6C99E] dark:border-[#38503D] rounded-3xl p-5 shadow-warm flex items-center justify-between">
            <div className="space-y-1">
              <p className="font-poppins text-4xl font-extrabold text-[#7D5335] dark:text-[#EFEADB]">
                {audits.length}
              </p>
              <p className="text-xs font-bold text-[#6B5E4F] dark:text-[#B2C4B5] uppercase tracking-wider">
                Audits Completed
              </p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-[#D6C99E]/50 dark:bg-[#1D2A20] flex items-center justify-center shrink-0">
              <ClipboardList className="w-6 h-6 text-[#7D5335] dark:text-[#E8B65A]" />
            </div>
          </div>

          {/* Card 4: Avg Impact Score */}
          <div className="bg-[#E4EBD8] dark:bg-[#1E2E22] border border-[#C5D9C4] dark:border-[#38503D] rounded-3xl p-5 shadow-warm flex items-center justify-between">
            <div className="space-y-1">
              <p className="font-poppins text-4xl font-extrabold text-[#3E5B47] dark:text-[#6BA07A]">
                {avgScore}%
              </p>
              <p className="text-xs font-bold text-[#6B5E4F] dark:text-[#B2C4B5] uppercase tracking-wider">
                Avg Impact Score
              </p>
            </div>
            {/* Circular Gauge */}
            <div className="w-12 h-12 rounded-full border-4 border-[#3E5B47] dark:border-[#6BA07A] flex items-center justify-center bg-[#FAF6EC] dark:bg-[#233428] shrink-0 font-bold text-xs text-[#3E5B47] dark:text-[#6BA07A]">
              ✓
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Community Activity & Community Needs Identified ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Community Activity Bar Chart */}
        <div className="bg-[#FAF6EC] dark:bg-[#233428] border border-[#E5DCB8] dark:border-[#324838] rounded-3xl p-6 shadow-warm space-y-4">
          <div className="flex items-center justify-between border-b border-[#E5DCB8] dark:border-[#324838] pb-3">
            <div>
              <h3 className="font-poppins text-base font-bold text-[#2C241B] dark:text-[#EFEADB]">
                Community Activity
              </h3>
              <p className="text-xs text-[#6B5E4F] dark:text-[#B2C4B5]">Activities by Type</p>
            </div>
            <div className="flex items-center gap-3 text-[11px] font-semibold text-[#6B5E4F] dark:text-[#B2C4B5]">
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[#D76B4D]" /> Cleanups
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[#3E5B47]" /> Plantation
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[#DFA84B]" /> Awareness
              </span>
            </div>
          </div>

          {/* Illustrated Bar Chart Visual */}
          <div className="pt-2 pb-1 space-y-3">
            <div className="h-44 flex items-end justify-between gap-3 px-2 border-b border-[#E5DCB8] dark:border-[#324838] pb-2">
              {MONTHLY_ACTIVITY.map((d) => (
                <div key={d.month} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                  <div className="w-full max-w-[28px] flex flex-col justify-end gap-1 h-full">
                    {/* Stacked / Grouped Bars */}
                    <div
                      className="w-full bg-[#D76B4D] rounded-t-md transition-all duration-300"
                      style={{ height: `${(d.cleanups / 80) * 100}%` }}
                    />
                    <div
                      className="w-full bg-[#3E5B47] dark:bg-[#557D5F] rounded-t-md transition-all duration-300"
                      style={{ height: `${(d.trees / 80) * 100}%` }}
                    />
                    <div
                      className="w-full bg-[#DFA84B] rounded-t-md transition-all duration-300"
                      style={{ height: `${(d.awareness / 80) * 100}%` }}
                    />
                  </div>
                  <span className="text-[11px] font-bold text-[#6B5E4F] dark:text-[#B2C4B5]">{d.month}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Community Needs Identified Donut Chart */}
        <div className="bg-[#FAF6EC] dark:bg-[#233428] border border-[#E5DCB8] dark:border-[#324838] rounded-3xl p-6 shadow-warm space-y-4">
          <div className="border-b border-[#E5DCB8] dark:border-[#324838] pb-3">
            <h3 className="font-poppins text-base font-bold text-[#2C241B] dark:text-[#EFEADB]">
              Community Needs Identified
            </h3>
            <p className="text-xs text-[#6B5E4F] dark:text-[#B2C4B5]">Ground Assessment Breakdown</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center pt-1">
            {/* Hand-drawn Donut Visual */}
            <div className="flex justify-center">
              <svg viewBox="0 0 140 140" className="w-36 h-36">
                <circle cx="70" cy="70" r="50" fill="none" stroke="#E5DCB8" strokeWidth="20" />
                {/* Waste Management 32% */}
                <circle cx="70" cy="70" r="50" fill="none" stroke="#D76B4D" strokeWidth="22" strokeDasharray="100 214" strokeDashoffset="0" />
                {/* Greenery 24% */}
                <circle cx="70" cy="70" r="50" fill="none" stroke="#3E5B47" strokeWidth="22" strokeDasharray="75 239" strokeDashoffset="-100" />
                {/* Accessibility 18% */}
                <circle cx="70" cy="70" r="50" fill="none" stroke="#DFA84B" strokeWidth="22" strokeDasharray="56 258" strokeDashoffset="-175" />
                {/* Infrastructure 15% */}
                <circle cx="70" cy="70" r="50" fill="none" stroke="#7D5335" strokeWidth="22" strokeDasharray="47 267" strokeDashoffset="-231" />
                {/* Public Facilities 11% */}
                <circle cx="70" cy="70" r="50" fill="none" stroke="#E09A3E" strokeWidth="22" strokeDasharray="36 278" strokeDashoffset="-278" />
                <circle cx="70" cy="70" r="38" fill="var(--bg-card)" />
              </svg>
            </div>

            {/* Legend list */}
            <div className="space-y-2 text-xs font-semibold">
              {COMMUNITY_NEEDS.map((item) => (
                <div key={item.label} className="flex items-center justify-between p-1.5 rounded-xl bg-[#F6F2E8] dark:bg-[#1C2C20]">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                    <span className="text-[#2C241B] dark:text-[#EFEADB]">{item.label}</span>
                  </div>
                  <span className="font-bold" style={{ color: item.color }}>{item.pct}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── 3. Recent Locations Visited ── */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-poppins text-base font-bold text-[#2C241B] dark:text-[#EFEADB]">
            Recent Locations
          </h2>
          <Link href="/locations">
            <Button variant="ghost" size="sm" className="text-xs text-[#3E5B47] dark:text-[#6BA07A] font-bold">
              View All <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {locations.slice(0, 4).map((loc) => (
            <Link key={loc.id} href="/locations">
              <div className="bg-[#FAF6EC] dark:bg-[#233428] border border-[#E5DCB8] dark:border-[#324838] rounded-3xl overflow-hidden hover:border-[#DFA84B] hover:-translate-y-1 transition-all shadow-warm cursor-pointer flex flex-col justify-between h-full">
                {/* Scene Illustration Thumbnail */}
                <div className="h-28 overflow-hidden">
                  <LocationIllustration type={loc.type} className="w-full h-full" />
                </div>

                <div className="p-4 space-y-1.5">
                  <h3 className="font-poppins text-sm font-bold text-[#2C241B] dark:text-[#EFEADB] truncate">
                    {loc.name}
                  </h3>
                  <p className="text-xs font-medium text-[#6B5E4F] dark:text-[#B2C4B5] capitalize">
                    {loc.type.replace("_", " ")}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

    </DashboardShell>
  );
}

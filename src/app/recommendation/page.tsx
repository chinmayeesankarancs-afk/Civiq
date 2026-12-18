"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useDemo } from "@/context/DemoContext";
import { Sparkles, XCircle, ThumbsUp, FileText, MapPin, ChevronDown, ChevronUp } from "lucide-react";

function RecommendationContent() {
  const searchParams = useSearchParams();
  const { audits } = useDemo();
  const auditId = searchParams.get("auditId");
  const audit = audits.find((a) => a.id === auditId) || audits[0];

  const [checklistOpen, setChecklistOpen] = useState(false);
  const [checkedActions, setCheckedActions] = useState<Record<number, boolean>>({ 0: true });

  const toggleAction = (idx: number) =>
    setCheckedActions((prev) => ({ ...prev, [idx]: !prev[idx] }));

  if (!audit) {
    return (
      <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
        <Navbar />
        <main className="flex-grow py-12 text-center text-[#8C7E74]">Audit not found.</main>
        <Footer />
      </div>
    );
  }

  const checklistItems = [
    "Obtain permission from site authority",
    `Procure ${audit.betterRecommendation?.resourcesRequired.specificItems[0] ?? "required materials"}`,
    `Brief ${audit.betterRecommendation?.resourcesRequired.volunteersCount ?? 0} volunteers`,
    "Coordinate with NGO programme lead",
    "Submit completion evidence after activity",
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <Navbar />

      <main className="flex-grow py-8 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full space-y-6">

        {/* Header */}
        <div className="bg-[#FFFDF9] border border-[#E6E1D6] rounded-3xl p-5 shadow-warm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="mustard">AI Recommendation</Badge>
              <Badge variant="sage">{audit.organizationName}</Badge>
            </div>
            <h1 className="font-poppins text-xl font-bold text-[#2D241E]">
              {audit.locationName}
            </h1>
            <p className="text-xs text-[#665A51] flex items-center gap-1 mt-0.5">
              <MapPin className="w-3 h-3 text-[#3B6244]" /> {audit.address}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Link href={`/reports?auditId=${audit.id}`}>
              <Button size="sm" variant="outline" className="text-xs">
                <FileText className="w-3.5 h-3.5 mr-1" /> Report
              </Button>
            </Link>
            <Link href="/audit">
              <Button size="sm" variant="primary" className="text-xs shadow-warm">
                New Audit
              </Button>
            </Link>
          </div>
        </div>

        {/* NOT NEEDED vs ACTUALLY NEEDED — main visual */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Not Needed */}
          <div className="bg-[#FFF3E0] border border-[#E65100]/30 rounded-3xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-[#E65100]/10 flex items-center justify-center">
                <XCircle className="w-4 h-4 text-[#E65100]" />
              </div>
              <span className="text-xs font-bold text-[#78350F] uppercase tracking-wider">Not Needed Here</span>
            </div>

            {/* Small illustration — crossed out activity */}
            <div className="flex justify-center py-2">
              <svg viewBox="0 0 100 70" fill="none" className="w-28 h-20 opacity-60">
                <rect x="10" y="15" width="80" height="50" rx="8" fill="#FFF3E0" stroke="#E65100" strokeWidth="1.5" strokeDasharray="4 2" />
                <path d="M30 35V25" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
                <circle cx="30" cy="20" r="8" fill="#78350F" opacity="0.4" />
                <path d="M50 35V25" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
                <circle cx="50" cy="20" r="8" fill="#78350F" opacity="0.4" />
                <path d="M70 35V25" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
                <circle cx="70" cy="20" r="8" fill="#78350F" opacity="0.4" />
                <line x1="15" y1="15" x2="85" y2="65" stroke="#E65100" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </div>

            <div>
              <h2 className="font-poppins text-xl font-bold text-[#2D241E]">{audit.proposedActivity}</h2>
              <p className="text-xs text-[#E65100] font-bold mt-1">{audit.suitabilityScore}% suitability</p>
            </div>
          </div>

          {/* Actually Needed */}
          {audit.betterRecommendation && (
            <div className="bg-[#E8F0E9] border-2 border-[#3B6244]/40 rounded-3xl p-6 space-y-4 shadow-warm">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#3B6244]/15 flex items-center justify-center">
                  <ThumbsUp className="w-4 h-4 text-[#3B6244]" />
                </div>
                <span className="text-xs font-bold text-[#3B6244] uppercase tracking-wider">Actually Needed</span>
              </div>

              {/* Illustration — positive activity */}
              <div className="flex justify-center py-2">
                <svg viewBox="0 0 100 70" fill="none" className="w-28 h-20">
                  <rect x="10" y="15" width="80" height="50" rx="8" fill="#E8F0E9" stroke="#3B6244" strokeWidth="1.5" />
                  <path d="M30 40V28" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
                  <circle cx="30" cy="22" r="9" fill="#3B6244" />
                  <circle cx="25" cy="26" r="6" fill="#5B8C67" />
                  <path d="M55 40V24" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
                  <circle cx="55" cy="16" r="12" fill="#3B6244" />
                  <circle cx="48" cy="22" r="8" fill="#5B8C67" />
                  <circle cx="62" cy="20" r="7" fill="#4E775A" />
                  <path d="M78 40V30" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
                  <circle cx="78" cy="24" r="8" fill="#3B6244" />
                  <path d="M15 55C35 50 65 53 85 50V60H15V55Z" fill="#3B6244" opacity="0.2" />
                  <circle cx="82" cy="58" r="8" fill="#3B6244" />
                  <path d="M78 58L81 61L86 55" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              <div>
                <h2 className="font-poppins text-xl font-bold text-[#2D241E]">{audit.betterRecommendation.activity}</h2>
                <div className="flex items-center gap-2 mt-2">
                  <span className="font-poppins text-3xl font-bold text-[#3B6244]">{audit.betterRecommendation.impactScore}%</span>
                  <span className="text-xs text-[#3B6244] font-semibold">Impact Score</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Here's Why */}
        {audit.betterRecommendation && (
          <Card className="bg-[#FFFDF9] p-5 space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#D97706]" />
              <h3 className="font-poppins text-base font-bold text-[#2D241E]">Here's Why</h3>
            </div>
            <div className="space-y-2">
              {audit.betterRecommendation.reasoning.map((r, i) => (
                <div key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-[#FAF8F5] border border-[#E6E1D6] text-xs text-[#665A51]">
                  <span className="text-[#3B6244] font-bold shrink-0 mt-0.5">✓</span>
                  <span className="leading-relaxed">{r}</span>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Resources with illustrated counts */}
        {audit.betterRecommendation && (
          <Card className="bg-[#FFFDF9] p-5 space-y-4">
            <h3 className="font-poppins text-base font-bold text-[#2D241E]">What You'll Need</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-[#E8F0E9]/60 border border-[#3B6244]/20">
                <svg viewBox="0 0 48 40" fill="none" className="w-12 h-10">
                  <circle cx="14" cy="12" r="6" fill="#78350F" />
                  <path d="M6 28C6 20 22 20 22 28" fill="#3B6244" opacity="0.7" />
                  <circle cx="34" cy="12" r="6" fill="#5C3D2E" />
                  <path d="M26 28C26 20 42 20 42 28" fill="#D97706" opacity="0.7" />
                  <circle cx="24" cy="10" r="7" fill="#78350F" />
                  <path d="M14 30C14 20 34 20 34 30" fill="#3B6244" />
                </svg>
                <p className="font-poppins text-2xl font-bold text-[#3B6244]">{audit.betterRecommendation.resourcesRequired.volunteersCount}</p>
                <p className="text-xs text-[#665A51]">Volunteers</p>
              </div>

              <div className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-[#FEF3C7]/60 border border-[#D97706]/20">
                <svg viewBox="0 0 48 48" fill="none" className="w-12 h-10">
                  <circle cx="24" cy="24" r="18" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
                  <path d="M24 12V24L32 30" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="24" cy="24" r="2" fill="#D97706" />
                </svg>
                <p className="font-poppins text-2xl font-bold text-[#D97706]">{audit.betterRecommendation.resourcesRequired.estimatedHoursPerDay}h</p>
                <p className="text-xs text-[#665A51]">Per Day</p>
              </div>

              <div className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-[#FDF8F3]/60 border border-[#78350F]/20">
                <svg viewBox="0 0 48 48" fill="none" className="w-12 h-10">
                  <rect x="8" y="20" width="32" height="22" rx="4" fill="#FDF8F3" stroke="#78350F" strokeWidth="2" />
                  <path d="M14 20V16C14 11 34 11 34 16V20" stroke="#78350F" strokeWidth="2" fill="none" />
                  <line x1="16" y1="30" x2="32" y2="30" stroke="#D97706" strokeWidth="2" strokeLinecap="round" />
                  <line x1="16" y1="36" x2="28" y2="36" stroke="#D97706" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <p className="font-poppins text-2xl font-bold text-[#78350F]">{audit.betterRecommendation.resourcesRequired.specificItems.length}</p>
                <p className="text-xs text-[#665A51]">Item Types</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {audit.betterRecommendation.resourcesRequired.specificItems.map((item, i) => (
                <Badge key={i} variant="neutral">{item}</Badge>
              ))}
            </div>
          </Card>
        )}

        {/* Collapsible checklist */}
        <div className="bg-[#FFFDF9] border border-[#E6E1D6] rounded-2xl overflow-hidden shadow-warm">
          <button
            type="button"
            onClick={() => setChecklistOpen(!checklistOpen)}
            className="w-full flex items-center justify-between p-4 text-left hover:bg-[#FAF8F5] transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8">
                <rect x="4" y="8" width="24" height="22" rx="4" fill="#FFFDF9" stroke="#D97706" strokeWidth="1.5" />
                <rect x="10" y="4" width="12" height="6" rx="2" fill="#D97706" />
                <circle cx="16" cy="7" r="1.5" fill="#FFFDF9" />
                <line x1="9" y1="16" x2="23" y2="16" stroke="#E6E1D6" strokeWidth="1.5" />
                <line x1="9" y1="20" x2="23" y2="20" stroke="#E6E1D6" strokeWidth="1.5" />
                <line x1="9" y1="24" x2="18" y2="24" stroke="#E6E1D6" strokeWidth="1.5" />
                <circle cx="9" cy="16" r="2" fill="#3B6244" />
                <circle cx="9" cy="20" r="2" fill="#3B6244" />
                <circle cx="9" cy="24" r="2" fill="#D97706" />
              </svg>
              <span className="font-poppins text-sm font-bold text-[#2D241E]">Implementation Checklist</span>
              <Badge variant="neutral" className="text-[10px]">
                {Object.values(checkedActions).filter(Boolean).length}/{checklistItems.length}
              </Badge>
            </div>
            {checklistOpen
              ? <ChevronUp className="w-4 h-4 text-[#8C7E74]" />
              : <ChevronDown className="w-4 h-4 text-[#8C7E74]" />
            }
          </button>

          {checklistOpen && (
            <div className="px-4 pb-4 space-y-2 border-t border-[#E6E1D6]">
              {checklistItems.map((action, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => toggleAction(idx)}
                  className="w-full text-left flex items-start gap-2.5 p-2.5 rounded-xl hover:bg-[#FAF8F5] transition-colors cursor-pointer"
                >
                  <div className={`w-4 h-4 rounded border-2 shrink-0 mt-0.5 flex items-center justify-center transition-colors ${checkedActions[idx] ? "bg-[#3B6244] border-[#3B6244]" : "border-[#E6E1D6]"}`}>
                    {checkedActions[idx] && <span className="text-white text-[10px] font-bold">✓</span>}
                  </div>
                  <span className={`text-xs ${checkedActions[idx] ? "line-through text-[#8C7E74]" : "text-[#2D241E] font-medium"}`}>
                    {action}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

      </main>
      <Footer />
    </div>
  );
}

export default function RecommendationPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
        <Navbar />
        <main className="flex-grow py-12 text-center text-[#8C7E74]">Loading recommendation...</main>
        <Footer />
      </div>
    }>
      <RecommendationContent />
    </Suspense>
  );
}

import React from "react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const stepIllustrations = [
  // Step 1: Select Location — map pin / community space
  <svg key="1" viewBox="0 0 80 70" fill="none" className="w-full h-full">
    <circle cx="40" cy="28" r="16" fill="#FEF3C7" />
    <path d="M40 12C32 12 26 18 26 28C26 40 40 56 40 56C40 56 54 40 54 28C54 18 48 12 40 12Z" fill="#D97706" opacity="0.8" />
    <circle cx="40" cy="28" r="7" fill="#FFFDF9" />
    <path d="M5 58C25 52 55 56 75 52V65H5V58Z" fill="#E8F0E9" />
    <rect x="12" y="48" width="14" height="12" rx="3" fill="#3B6244" opacity="0.4" />
    <rect x="54" y="46" width="14" height="14" rx="3" fill="#3B6244" opacity="0.4" />
  </svg>,
  // Step 2: Field Audit — clipboard with checklist
  <svg key="2" viewBox="0 0 80 70" fill="none" className="w-full h-full">
    <rect x="16" y="14" width="48" height="52" rx="8" fill="#FFFDF9" stroke="#E6E1D6" strokeWidth="2" />
    <rect x="26" y="8" width="28" height="12" rx="4" fill="#D97706" />
    <circle cx="40" cy="14" r="3" fill="#FFFDF9" />
    <line x1="24" y1="32" x2="56" y2="32" stroke="#E6E1D6" strokeWidth="1.5" />
    <line x1="24" y1="42" x2="56" y2="42" stroke="#E6E1D6" strokeWidth="1.5" />
    <line x1="24" y1="52" x2="48" y2="52" stroke="#E6E1D6" strokeWidth="1.5" />
    <circle cx="24" cy="32" r="4" fill="#3B6244" />
    <path d="M22 32L23.5 33.5L27 30" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="24" cy="42" r="4" fill="#3B6244" />
    <path d="M22 42L23.5 43.5L27 40" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="24" cy="52" r="4" fill="#D97706" />
  </svg>,
  // Step 3: Readiness Engine — small illustrated analysis
  <svg key="3" viewBox="0 0 80 70" fill="none" className="w-full h-full">
    <rect x="10" y="20" width="60" height="40" rx="8" fill="#FFFDF9" stroke="#E6E1D6" strokeWidth="2" />
    {/* Bar chart */}
    <rect x="20" y="44" width="8" height="12" rx="2" fill="#E6E1D6" />
    <rect x="32" y="36" width="8" height="20" rx="2" fill="#D97706" opacity="0.7" />
    <rect x="44" y="30" width="8" height="26" rx="2" fill="#3B6244" opacity="0.8" />
    <rect x="56" y="38" width="8" height="18" rx="2" fill="#3B6244" opacity="0.5" />
    {/* Sparkle */}
    <circle cx="58" cy="16" r="8" fill="#FEF3C7" />
    <path d="M58 10V22M52 16H64" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M54 12L62 20M62 12L54 20" stroke="#D97706" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
  </svg>,
  // Step 4: Impact Decision — lightbulb / community action
  <svg key="4" viewBox="0 0 80 70" fill="none" className="w-full h-full">
    <circle cx="40" cy="26" r="16" fill="#FEF3C7" />
    <path d="M32 26C32 20 36 16 40 16C44 16 48 20 48 26C48 30 46 33 44 36H36C34 33 32 30 32 26Z" fill="#D97706" opacity="0.8" />
    <rect x="35" y="36" width="10" height="4" rx="2" fill="#78350F" opacity="0.6" />
    <rect x="36" y="40" width="8" height="3" rx="1.5" fill="#78350F" opacity="0.4" />
    <circle cx="40" cy="26" r="4" fill="#FEF3C7" />
    <path d="M5 58C25 52 55 56 75 52V65H5V58Z" fill="#E8F0E9" />
    <circle cx="22" cy="54" r="4" fill="#3B6244" opacity="0.5" />
    <circle cx="58" cy="52" r="4" fill="#3B6244" opacity="0.5" />
    <path d="M30 58C30 50 40 46 40 58" fill="#3B6244" opacity="0.4" />
  </svg>,
];

const steps = [
  { number: "01", title: "Select Location", description: "Pick a site — school, beach, care home, or park." },
  { number: "02", title: "10-Min Field Audit", description: "Record space, resources, walls & accessibility." },
  { number: "03", title: "Readiness Analysis", description: "Rule-based engine scores community suitability." },
  { number: "04", title: "Impact Decision", description: "Get the optimal intervention with clear reasoning." },
];

export const WorkflowSection = () => {
  return (
    <section id="how-it-works" className="py-16 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <Badge variant="sage">Simple Field Workflow</Badge>
          <h2 className="font-poppins text-3xl font-bold text-[#2D241E]">How CIVIQ Works in 4 Steps</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <Card key={idx} hoverable className="relative flex flex-col p-5 space-y-3">
              <div className="h-20 flex items-center justify-center">
                {stepIllustrations[idx]}
              </div>
              <div className="flex items-center justify-between">
                <h3 className="font-poppins text-sm font-bold text-[#2D241E]">{step.title}</h3>
                <span className="font-poppins text-xl font-bold text-[#E6E1D6]">{step.number}</span>
              </div>
              <p className="text-xs text-[#665A51] leading-relaxed">{step.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

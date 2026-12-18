import React from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    title: "100% Explainable AI",
    description: "Every recommendation shows transparent ground-truth reasoning.",
    illustration: (
      <svg viewBox="0 0 60 50" fill="none" className="w-14 h-12">
        <rect x="8" y="10" width="44" height="32" rx="6" fill="#E8F0E9" />
        <circle cx="22" cy="22" r="6" fill="#3B6244" opacity="0.7" />
        <path d="M20 22L21.5 23.5L25 20" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="32" y1="20" x2="46" y2="20" stroke="#3B6244" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
        <line x1="32" y1="26" x2="42" y2="26" stroke="#3B6244" strokeWidth="2" strokeLinecap="round" opacity="0.3" />
        <circle cx="22" cy="34" r="6" fill="#D97706" opacity="0.7" />
        <path d="M20 34L21.5 35.5L25 32" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="32" y1="32" x2="46" y2="32" stroke="#D97706" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
        <line x1="32" y1="38" x2="40" y2="38" stroke="#D97706" strokeWidth="2" strokeLinecap="round" opacity="0.3" />
      </svg>
    ),
  },
  {
    title: "Dynamic Audit Forms",
    description: "Adapts for institutions, care homes, beaches, and parks.",
    illustration: (
      <svg viewBox="0 0 60 50" fill="none" className="w-14 h-12">
        <rect x="6" y="8" width="22" height="30" rx="4" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
        <rect x="32" y="8" width="22" height="30" rx="4" fill="#E8F0E9" stroke="#3B6244" strokeWidth="1.5" />
        <line x1="12" y1="18" x2="22" y2="18" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="12" y1="23" x2="22" y2="23" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="12" y1="28" x2="18" y2="28" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="38" y1="18" x2="48" y2="18" stroke="#3B6244" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="38" y1="23" x2="48" y2="23" stroke="#3B6244" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="38" y1="28" x2="44" y2="28" stroke="#3B6244" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M28 22L32 22" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />
        <path d="M30 20L32 22L30 24" stroke="#78350F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Resource Matcher",
    description: "Calculates volunteers, hours, plant counts & meal budgets.",
    illustration: (
      <svg viewBox="0 0 60 50" fill="none" className="w-14 h-12">
        <circle cx="20" cy="18" r="7" fill="#78350F" opacity="0.7" />
        <path d="M10 36C10 26 30 26 30 36" fill="#3B6244" opacity="0.6" />
        <circle cx="40" cy="18" r="7" fill="#5C3D2E" opacity="0.7" />
        <path d="M30 36C30 26 50 26 50 36" fill="#D97706" opacity="0.6" />
        <rect x="22" y="38" width="16" height="8" rx="3" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
        <line x1="26" y1="42" x2="34" y2="42" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Printable Reports",
    description: "Generate PDF reports with suitability scores and rationale.",
    illustration: (
      <svg viewBox="0 0 60 50" fill="none" className="w-14 h-12">
        <rect x="8" y="6" width="34" height="42" rx="5" fill="#FFFDF9" stroke="#E6E1D6" strokeWidth="1.5" />
        <rect x="14" y="6" width="34" height="42" rx="5" fill="#FFFDF9" stroke="#D97706" strokeWidth="1.5" />
        <line x1="20" y1="20" x2="42" y2="20" stroke="#E6E1D6" strokeWidth="1.5" />
        <line x1="20" y1="27" x2="42" y2="27" stroke="#E6E1D6" strokeWidth="1.5" />
        <line x1="20" y1="34" x2="36" y2="34" stroke="#E6E1D6" strokeWidth="1.5" />
        <rect x="18" y="12" width="12" height="4" rx="2" fill="#3B6244" opacity="0.5" />
        <circle cx="44" cy="38" r="8" fill="#3B6244" />
        <path d="M40 38L43 41L48 35" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export const FeaturesSection = () => {
  return (
    <section id="features" className="py-16 bg-[#FAF8F5] border-t border-[#E6E1D6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <Badge variant="mustard">Feature Highlights</Badge>
          <h2 className="font-poppins text-3xl font-bold text-[#2D241E]">
            Designed for NGOs & Community Teams
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item, idx) => (
            <Card key={idx} hoverable className="bg-[#FFFDF9] p-5 space-y-3">
              <div className="flex justify-center pt-1">
                {item.illustration}
              </div>
              <h3 className="font-poppins text-sm font-bold text-[#2D241E]">{item.title}</h3>
              <p className="text-xs text-[#665A51] leading-relaxed">{item.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

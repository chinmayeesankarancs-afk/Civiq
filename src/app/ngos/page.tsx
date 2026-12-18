"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { DashboardShell } from "@/components/dashboard/shell";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { NgoIllustration } from "@/components/illustrations/ngo-illustrations";
import { AuditReportModal } from "@/components/ui/audit-report-modal";
import { ConfirmDeleteModal } from "@/components/ui/confirm-delete-modal";
import { useDemo } from "@/context/DemoContext";
import { MOCK_NGO_DETAILS } from "@/data/mock-data";
import { AuditRecord } from "@/types";
import { MapPin, Phone, Globe, Users, ClipboardList, ArrowLeft, Eye, Download, Trash2 } from "lucide-react";

const categoryColors: Record<string, string> = {
  Environment: "sage",
  "Children Welfare": "mustard",
  "Elderly Care": "earth",
  Education: "sage",
  "Community Service": "neutral",
};

// Top Hero Banner Illustration for NGO Details Page
const NgoHeroBanner = () => (
  <svg viewBox="0 0 600 160" fill="none" className="w-full h-full object-cover">
    <rect width="600" height="160" fill="#E8EEDC" />
    <circle cx="530" cy="35" r="30" fill="#F5EED8" />
    <path d="M0 110C120 95 360 115 600 100V160H0V110Z" fill="#C5D9C4" />
    <path d="M0 130C150 120 400 128 600 120V160H0V130Z" fill="#3E5B47" opacity="0.2" />
    
    {/* Trees */}
    <path d="M80 135V80" stroke="#7D5335" strokeWidth="6" strokeLinecap="round" />
    <circle cx="80" cy="65" r="28" fill="#3E5B47" />
    <circle cx="62" cy="75" r="20" fill="#557D5F" />
    <path d="M510 135V85" stroke="#7D5335" strokeWidth="6" strokeLinecap="round" />
    <circle cx="510" cy="70" r="26" fill="#3E5B47" />

    {/* Community People Figures Planting Trees */}
    <circle cx="210" cy="95" r="10" fill="#C49067" />
    <path d="M190 145C190 120 230 120 230 145" fill="#D76B4D" />
    <circle cx="280" cy="90" r="11" fill="#7D5335" />
    <path d="M255 145C255 116 305 116 305 145" fill="#DFA84B" />
    <circle cx="360" cy="98" r="9.5" fill="#C49067" />
    <path d="M340 145C340 124 380 124 380 145" fill="#3E5B47" />

    {/* Saplings */}
    <path d="M235 145V125" stroke="#7D5335" strokeWidth="3" strokeLinecap="round" />
    <circle cx="235" cy="122" r="7" fill="#557D5F" />
    <path d="M315 145V128" stroke="#7D5335" strokeWidth="3" strokeLinecap="round" />
    <circle cx="315" cy="125" r="6" fill="#DFA84B" />
  </svg>
);

function NgosContent() {
  const searchParams = useSearchParams();
  const idFromUrl = searchParams.get("id");
  const { ngos, audits, deleteNgo, deleteAudit } = useDemo();

  const [selectedId, setSelectedId] = useState<string | null>(idFromUrl);
  const [selectedAudit, setSelectedAudit] = useState<AuditRecord | null>(null);
  const [deleteNgoId, setDeleteNgoId] = useState<string | null>(null);

  const selectedNgo = selectedId ? ngos.find((n) => n.id === selectedId) : null;
  const selectedDetails = selectedId
    ? MOCK_NGO_DETAILS[selectedId] || {
        category: "Environment • Community • Sustainability",
        description: `${selectedNgo?.name} works towards a cleaner, greener and healthier environment through community engagement and sustainable practices.`,
        contactPerson: "Priya Sundaram",
        contactRole: "Programme Lead",
        contactPhone: "+91 98765 43210",
        contactEmail: "contact@ngo.org",
        address: "Chennai, Tamil Nadu",
        focusAreas: ["Environment", "Community", "Sustainability"],
        color: "#3E5B47",
      }
    : null;

  const ngoAudits = selectedId
    ? audits.filter(
        (a) =>
          selectedNgo &&
          (a.organizationName === selectedNgo.name ||
            a.organizationName.includes(selectedNgo.name.split(" ")[0]))
      )
    : [];

  const ngoToDelete = ngos.find((n) => n.id === deleteNgoId);

  // Download audit report text file helper
  const handleDownloadReport = (audit: AuditRecord) => {
    const reportText = `==================================================
CIVIQ - COMMUNITY READINESS AUDIT REPORT
==================================================
Audit ID: ${audit.id.toUpperCase()}
Visit Date: ${audit.visitDate}
Auditor: ${audit.auditorName}
Organisation: ${audit.organizationName}

LOCATION DETAILS:
-----------------
Name: ${audit.locationName}
Type: ${audit.locationType.replace("_", " ")}
Address: ${audit.address}
Authority Contact: ${audit.authority.name} (${audit.authority.phone})

RECOMMENDED GROUND ACTIVITY:
----------------------------
Activity: ${audit.betterRecommendation?.activity || audit.proposedActivity}
Impact Score: ${audit.betterRecommendation?.impactScore || audit.suitabilityScore}%

==================================================
CIVIQ Platform · Verified Community Readiness Data
==================================================`;

    const blob = new Blob([reportText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `CIVIQ_Audit_Report_${audit.locationName.replace(/[^a-zA-Z0-9]/g, "_")}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (selectedNgo && selectedDetails) {
    return (
      <DashboardShell title="NGO Details" greeting={selectedNgo.name}>
        {/* Back and Delete Actions */}
        <div className="flex items-center justify-between mb-4">
          <button
            type="button"
            onClick={() => setSelectedId(null)}
            className="flex items-center gap-1.5 text-xs font-bold text-[#6B5E4F] dark:text-[#B2C4B5] hover:text-[#3E5B47] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> Back to NGOs
          </button>

          <button
            type="button"
            onClick={() => setDeleteNgoId(selectedNgo.id)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-2xl border border-[#D76B4D]/40 text-[#D76B4D] text-xs font-bold hover:bg-[#F2D8D2] dark:hover:bg-[#3E2824] transition-colors cursor-pointer"
          >
            <Trash2 className="w-4 h-4" /> Delete NGO
          </button>
        </div>

        {/* ── Frame 2 Redesign Layout ── */}
        <div className="space-y-6">
          
          {/* Top Hero Card Banner */}
          <div className="bg-[#FAF6EC] dark:bg-[#233428] border border-[#E5DCB8] dark:border-[#324838] rounded-3xl overflow-hidden shadow-warm">
            <div className="h-44 overflow-hidden relative">
              <NgoHeroBanner />
            </div>

            <div className="p-6 space-y-4">
              <div>
                <h2 className="font-poppins text-2xl font-bold text-[#2C241B] dark:text-[#EFEADB]">
                  {selectedNgo.name}
                </h2>
                <p className="text-xs font-bold text-[#3E5B47] dark:text-[#6BA07A] mt-1">
                  Environment • Community • Sustainability
                </p>
              </div>

              {/* Contact meta row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs pt-1">
                <div className="p-3 rounded-2xl bg-[#F6F2E8] dark:bg-[#1C2C20] border border-[#E5DCB8] dark:border-[#324838]">
                  <span className="text-[#8E8170] block text-[10px] font-bold uppercase">Location</span>
                  <span className="font-bold text-[#2C241B] dark:text-[#EFEADB]">{selectedDetails.address}</span>
                </div>
                <div className="p-3 rounded-2xl bg-[#F6F2E8] dark:bg-[#1C2C20] border border-[#E5DCB8] dark:border-[#324838]">
                  <span className="text-[#8E8170] block text-[10px] font-bold uppercase">Contact</span>
                  <span className="font-bold text-[#2C241B] dark:text-[#EFEADB]">{selectedDetails.contactPhone}</span>
                </div>
                <div className="p-3 rounded-2xl bg-[#F6F2E8] dark:bg-[#1C2C20] border border-[#E5DCB8] dark:border-[#324838]">
                  <span className="text-[#8E8170] block text-[10px] font-bold uppercase">Website</span>
                  <span className="font-bold text-[#3E5B47] dark:text-[#6BA07A] truncate block">greenearthtrust.org</span>
                </div>
              </div>
            </div>
          </div>

          {/* About & Total Audits */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-[#FAF6EC] dark:bg-[#233428] border border-[#E5DCB8] dark:border-[#324838] rounded-3xl p-6 shadow-warm space-y-3">
              <h3 className="font-poppins text-base font-bold text-[#2C241B] dark:text-[#EFEADB]">About</h3>
              <p className="text-xs text-[#6B5E4F] dark:text-[#B2C4B5] leading-relaxed">
                {selectedDetails.description}
              </p>
            </div>

            <div className="bg-[#E4EBD8] dark:bg-[#1E2E22] border border-[#C5D9C4] dark:border-[#324838] rounded-3xl p-6 shadow-warm flex flex-col items-center justify-center text-center gap-1">
              <span className="text-xs font-bold text-[#6B5E4F] dark:text-[#B2C4B5] uppercase tracking-wider">
                Total Audits
              </span>
              <p className="font-poppins text-5xl font-extrabold text-[#3E5B47] dark:text-[#6BA07A]">
                {ngoAudits.length}
              </p>
            </div>
          </div>

          {/* Recent Audits Cards */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-poppins text-base font-bold text-[#2C241B] dark:text-[#EFEADB]">Recent Audits</h3>
              <Badge variant="sage" className="text-[10px]">Verified Records</Badge>
            </div>

            {ngoAudits.length === 0 ? (
              <p className="text-xs text-[#8E8170] italic py-6 text-center bg-[#FAF6EC] dark:bg-[#233428] rounded-3xl border border-[#E5DCB8] dark:border-[#324838]">
                No audits recorded for this organization yet.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ngoAudits.map((audit) => (
                  <div
                    key={audit.id}
                    className="bg-[#FAF6EC] dark:bg-[#233428] border border-[#E5DCB8] dark:border-[#324838] rounded-3xl p-5 shadow-warm space-y-4 flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-poppins text-sm font-bold text-[#2C241B] dark:text-[#EFEADB]">{audit.locationName}</h4>
                        <span className="text-[11px] font-semibold text-[#8E8170]">{audit.visitDate}</span>
                      </div>
                      <p className="text-xs text-[#6B5E4F] dark:text-[#B2C4B5] flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#3E5B47]" /> {audit.address}
                      </p>
                    </div>

                    {/* Actions: View Audit Primary, Download Secondary */}
                    <div className="flex gap-2 pt-2 border-t border-[#E5DCB8] dark:border-[#324838]">
                      <button
                        type="button"
                        onClick={() => setSelectedAudit(audit)}
                        className="flex-1 py-2.5 rounded-2xl bg-[#3E5B47] hover:bg-[#2F4737] text-white text-xs font-bold shadow-warm transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Eye className="w-4 h-4" /> View Audit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDownloadReport(audit)}
                        className="flex-1 py-2.5 rounded-2xl bg-[#F5EED8] dark:bg-[#1D2A20] border border-[#E5DCB8] dark:border-[#324838] text-xs font-bold text-[#7D5335] dark:text-[#E8B65A] hover:bg-[#E5DCB8] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Download className="w-4 h-4" /> Download
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* Audit Report Preview Modal */}
        <AuditReportModal
          audit={selectedAudit}
          isOpen={!!selectedAudit}
          onClose={() => setSelectedAudit(null)}
          onDelete={(id) => deleteAudit(id)}
        />

        {/* Delete NGO Confirm Modal */}
        <ConfirmDeleteModal
          isOpen={!!deleteNgoId}
          title="Delete NGO Profile?"
          itemName={selectedNgo.name}
          itemType="NGO"
          description="Are you sure you want to delete this partner NGO profile?"
          onCancel={() => setDeleteNgoId(null)}
          onConfirm={() => {
            if (deleteNgoId) {
              deleteNgo(deleteNgoId);
              setSelectedId(null);
            }
            setDeleteNgoId(null);
          }}
        />
      </DashboardShell>
    );
  }

  return (
    <DashboardShell title="Partner NGOs" greeting="Chennai-based community organisations">
      {ngos.length === 0 ? (
        <div className="text-center py-12 bg-[#FAF6EC] dark:bg-[#233428] border border-[#E5DCB8] dark:border-[#324838] rounded-3xl text-[#8E8170]">
          No partner NGOs listed.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ngos.map((ngo) => {
            const details = MOCK_NGO_DETAILS[ngo.id] || {
              category: "Community Service",
              description: `${ngo.name} conducts community drives and field assessments in Chennai.`,
            };
            return (
              <div
                key={ngo.id}
                className="bg-[#FAF6EC] dark:bg-[#233428] border border-[#E5DCB8] dark:border-[#324838] rounded-3xl p-5 space-y-4 shadow-warm hover:border-[#DFA84B] transition-all flex flex-col justify-between"
              >
                <div className="space-y-3 cursor-pointer" onClick={() => setSelectedId(ngo.id)}>
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0 border border-[#E5DCB8] dark:border-[#324838]">
                      <NgoIllustration ngoId={ngo.id} className="w-full h-full" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-poppins text-sm font-bold text-[#2C241B] dark:text-[#EFEADB] leading-tight">
                        {ngo.name}
                      </h3>
                      <Badge variant={(categoryColors[details.category] as any) || "neutral"} className="text-[10px] mt-1">
                        {details.category}
                      </Badge>
                      <p className="text-[11px] text-[#6B5E4F] dark:text-[#B2C4B5] mt-1 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#3E5B47]" /> {ngo.city}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-[#6B5E4F] dark:text-[#B2C4B5] leading-relaxed line-clamp-2">
                    {details.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#E5DCB8] dark:border-[#324838]">
                  <button
                    type="button"
                    onClick={() => setSelectedId(ngo.id)}
                    className="text-xs font-bold text-[#3E5B47] dark:text-[#6BA07A] hover:underline cursor-pointer"
                  >
                    View Details →
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeleteNgoId(ngo.id)}
                    className="p-1.5 rounded-xl text-[#D76B4D] hover:bg-[#F2D8D2] dark:hover:bg-[#3E2824] transition-colors cursor-pointer"
                    title="Delete NGO"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Delete NGO Modal */}
      <ConfirmDeleteModal
        isOpen={!!deleteNgoId}
        title="Delete NGO?"
        itemName={ngoToDelete?.name}
        itemType="NGO"
        description="Are you sure you want to permanently delete this NGO entry?"
        onCancel={() => setDeleteNgoId(null)}
        onConfirm={() => {
          if (deleteNgoId) deleteNgo(deleteNgoId);
          setDeleteNgoId(null);
        }}
      />
    </DashboardShell>
  );
}

export default function NgosPage() {
  return (
    <Suspense
      fallback={
        <DashboardShell title="Partner NGOs" greeting="Loading partner NGOs...">
          <div className="py-12 text-center text-[#8E8170]">Loading NGO directory...</div>
        </DashboardShell>
      }
    >
      <NgosContent />
    </Suspense>
  );
}

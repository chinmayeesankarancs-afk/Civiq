"use client";

import React, { useState } from "react";
import { AuditRecord } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ConfirmDeleteModal } from "@/components/ui/confirm-delete-modal";
import { LocationIllustration } from "@/components/illustrations/ngo-illustrations";
import {
  X,
  Download,
  Printer,
  MapPin,
  Calendar,
  Sparkles,
  CheckCircle2,
  Trash2,
  Sprout,
  Users,
  Clock,
} from "lucide-react";

interface AuditReportModalProps {
  audit: AuditRecord | null;
  isOpen: boolean;
  onClose: () => void;
  onDelete?: (auditId: string) => void;
}

export const AuditReportModal: React.FC<AuditReportModalProps> = ({
  audit,
  isOpen,
  onClose,
  onDelete,
}) => {
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  if (!isOpen || !audit) return null;

  const score = audit.betterRecommendation?.impactScore ?? audit.suitabilityScore;

  const handleDownload = () => {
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
Authority Contact: ${audit.authority.name} (${audit.authority.role}, ${audit.authority.phone})

AUDIT OUTCOME & IMPACT EVALUATION:
----------------------------------
Proposed Activity: ${audit.proposedActivity}
Recommended Ground Action: ${audit.betterRecommendation?.activity || audit.proposedActivity}
Impact Rating: ${score}/100

KEY FINDINGS & EVIDENCE:
------------------------
${audit.betterRecommendation?.reasoning.map((r, i) => `${i + 1}. ${r}`).join("\n") || "Ground observations recorded."}

RESOURCES REQUIRED:
-------------------
Volunteers Count: ${audit.betterRecommendation?.resourcesRequired.volunteersCount || 10}
Estimated Hours/Day: ${audit.betterRecommendation?.resourcesRequired.estimatedHoursPerDay || 4}
Specific Items Needed: ${audit.betterRecommendation?.resourcesRequired.specificItems.join(", ") || "Standard field kit"}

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

    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);
  };

  const handlePrint = () => {
    if (typeof window !== "undefined") window.print();
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
        <div className="bg-[#FAF6EC] dark:bg-[#233428] border border-[#E5DCB8] dark:border-[#324838] rounded-3xl max-w-2xl w-full my-auto shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
          
          {/* Top Control Bar (Frame 4 Header Style) */}
          <div className="px-6 py-4 border-b border-[#E5DCB8] dark:border-[#324838] flex items-center justify-between bg-[#F6F2E8] dark:bg-[#1C2C20] shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#3E5B47] flex items-center justify-center text-white">
                <Sprout className="w-4 h-4 text-[#F5EED8]" />
              </div>
              <div>
                <h3 className="font-poppins text-base font-bold text-[#2C241B] dark:text-[#EFEADB]">
                  Audit Details
                </h3>
                <p className="text-[11px] font-semibold text-[#8E8170]">ID: {audit.id.toUpperCase()}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrint}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#E8EEDC] dark:bg-[#1D2A20] text-xs font-bold text-[#3E5B47] dark:text-[#E8B65A] hover:bg-[#3E5B47] hover:text-white transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" /> Print
              </button>
              {onDelete && (
                <button
                  type="button"
                  onClick={() => setShowConfirmDelete(true)}
                  className="p-1.5 rounded-xl border border-[#D76B4D]/30 text-[#D76B4D] hover:bg-[#F2D8D2] dark:hover:bg-[#3E2824] transition-colors cursor-pointer"
                  title="Delete Audit"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-xl text-[#8E8170] hover:text-[#2C241B] dark:hover:text-[#EFEADB] hover:bg-[#E5DCB8] dark:hover:bg-[#324838] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Download Success Notification */}
          {downloadSuccess && (
            <div className="bg-[#3E5B47] text-white px-4 py-2 text-xs font-bold flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> Report downloaded successfully!
            </div>
          )}

          {/* Modal Content Scrollable Container */}
          <div className="p-6 overflow-y-auto space-y-5">
            
            {/* 1. Header Location & Date Banner */}
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="font-poppins text-2xl font-bold text-[#2C241B] dark:text-[#EFEADB]">
                  {audit.locationName}
                </h2>
                <p className="text-xs font-semibold text-[#6B5E4F] dark:text-[#B2C4B5] capitalize flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-[#3E5B47]" /> {audit.locationType.replace("_", " ")} • {audit.address}
                </p>
              </div>
              <Badge variant="mustard" className="text-xs shrink-0">
                <Calendar className="w-3 h-3 mr-1" /> {audit.visitDate}
              </Badge>
            </div>

            {/* 2. Landscape Scenery Illustration (Frame 4 Top Illustration) */}
            <div className="h-40 rounded-3xl overflow-hidden border border-[#E5DCB8] dark:border-[#324838] relative shadow-warm">
              <LocationIllustration type={audit.locationType} className="w-full h-full" />
            </div>

            {/* 3. Audit Summary Card (Gauge Score 72/100 style) */}
            <div className="bg-[#F6F2E8] dark:bg-[#1C2C20] border border-[#E5DCB8] dark:border-[#324838] rounded-3xl p-5 shadow-warm space-y-3">
              <h4 className="font-poppins text-xs font-bold text-[#8E8170] uppercase tracking-wider">
                Audit Summary
              </h4>

              <div className="grid grid-cols-3 gap-3 items-center text-center">
                {/* Community Need */}
                <div className="p-3 rounded-2xl bg-[#FAF6EC] dark:bg-[#233428] border border-[#E5DCB8] dark:border-[#324838]">
                  <span className="text-[10px] font-bold text-[#8E8170] uppercase block">Community Need</span>
                  <span className="font-poppins text-xs font-bold text-[#2C241B] dark:text-[#EFEADB] mt-1 block">
                    {audit.proposedActivity.split(" ")[0]} Management
                  </span>
                </div>

                {/* Sustainability Score Gauge (e.g. 72/100) */}
                <div className="p-3 rounded-2xl bg-[#FAF6EC] dark:bg-[#233428] border border-[#E5DCB8] dark:border-[#324838] flex flex-col items-center justify-center">
                  <span className="text-[10px] font-bold text-[#8E8170] uppercase block mb-0.5">Sustainability Score</span>
                  <div className="flex items-baseline gap-0.5">
                    <span className="font-poppins text-2xl font-extrabold text-[#3E5B47] dark:text-[#6BA07A]">{score}</span>
                    <span className="text-xs font-bold text-[#8E8170]">/100</span>
                  </div>
                </div>

                {/* Status Badge */}
                <div className="p-3 rounded-2xl bg-[#FAF6EC] dark:bg-[#233428] border border-[#E5DCB8] dark:border-[#324838] flex flex-col items-center justify-center">
                  <span className="text-[10px] font-bold text-[#8E8170] uppercase block mb-1">Status</span>
                  <Badge variant={audit.status === "recommended" ? "sage" : "warning"} className="text-xs font-bold">
                    {audit.status === "recommended" ? "Completed" : "Action Required"}
                  </Badge>
                </div>
              </div>
            </div>

            {/* 4. Key Findings Checklist (Frame 4 Style) */}
            <div className="bg-[#FAF6EC] dark:bg-[#233428] border border-[#E5DCB8] dark:border-[#324838] rounded-3xl p-5 shadow-warm space-y-3">
              <h4 className="font-poppins text-sm font-bold text-[#2C241B] dark:text-[#EFEADB] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#DFA84B]" /> Key Findings & Evidence
              </h4>

              <div className="space-y-2 text-xs font-medium text-[#6B5E4F] dark:text-[#B2C4B5]">
                {audit.betterRecommendation?.reasoning.map((reason, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 p-3 rounded-2xl bg-[#F6F2E8] dark:bg-[#1C2C20] border border-[#E5DCB8] dark:border-[#324838]">
                    <span className="text-[#3E5B47] dark:text-[#6BA07A] font-bold shrink-0">🍃</span>
                    <span className="leading-relaxed">{reason}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 5. Resource Requirements */}
            {audit.betterRecommendation && (
              <div className="bg-[#FAF6EC] dark:bg-[#233428] border border-[#E5DCB8] dark:border-[#324838] rounded-3xl p-5 shadow-warm space-y-3">
                <h4 className="font-poppins text-sm font-bold text-[#2C241B] dark:text-[#EFEADB]">
                  Resources Needed
                </h4>
                <div className="grid grid-cols-3 gap-3 text-center text-xs">
                  <div className="p-3 rounded-2xl bg-[#E8EEDC] dark:bg-[#1C2C20]">
                    <Users className="w-4 h-4 text-[#3E5B47] mx-auto mb-1" />
                    <p className="font-poppins text-lg font-bold text-[#3E5B47] dark:text-[#6BA07A]">
                      {audit.betterRecommendation.resourcesRequired.volunteersCount}
                    </p>
                    <p className="text-[10px] text-[#6B5E4F] dark:text-[#B2C4B5]">Volunteers</p>
                  </div>
                  <div className="p-3 rounded-2xl bg-[#F5EED8] dark:bg-[#364A3B]">
                    <Clock className="w-4 h-4 text-[#DFA84B] mx-auto mb-1" />
                    <p className="font-poppins text-lg font-bold text-[#DFA84B]">
                      {audit.betterRecommendation.resourcesRequired.estimatedHoursPerDay}h
                    </p>
                    <p className="text-[10px] text-[#6B5E4F] dark:text-[#B2C4B5]">Per Day</p>
                  </div>
                  <div className="p-3 rounded-2xl bg-[#F6F2E8] dark:bg-[#1C2C20]">
                    <p className="font-poppins text-lg font-bold text-[#7D5335]">
                      {audit.betterRecommendation.resourcesRequired.specificItems.length}
                    </p>
                    <p className="text-[10px] text-[#6B5E4F] dark:text-[#B2C4B5]">Item Types</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Big Full-Width Bottom Download Button (Frame 4 Footer Style) */}
          <div className="p-6 pt-3 border-t border-[#E5DCB8] dark:border-[#324838] bg-[#F6F2E8] dark:bg-[#1C2C20] shrink-0">
            <button
              type="button"
              onClick={handleDownload}
              className="w-full py-3.5 rounded-2xl bg-[#3E5B47] hover:bg-[#2F4737] text-white font-bold text-sm shadow-warm transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Download className="w-5 h-5" /> Download Audit Report
            </button>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {onDelete && (
        <ConfirmDeleteModal
          isOpen={showConfirmDelete}
          title="Delete Audit Record?"
          itemName={audit.locationName}
          itemType="audit"
          description="Are you sure you want to delete this audit report? This action cannot be undone."
          onCancel={() => setShowConfirmDelete(false)}
          onConfirm={() => {
            setShowConfirmDelete(false);
            onDelete(audit.id);
            onClose();
          }}
        />
      )}
    </>
  );
};

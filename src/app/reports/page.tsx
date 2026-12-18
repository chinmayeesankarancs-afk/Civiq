"use client";

import React, { useState } from "react";
import { DashboardShell } from "@/components/dashboard/shell";
import { Badge } from "@/components/ui/badge";
import { LocationIllustration } from "@/components/illustrations/ngo-illustrations";
import { AuditReportModal } from "@/components/ui/audit-report-modal";
import { ConfirmDeleteModal } from "@/components/ui/confirm-delete-modal";
import { useDemo } from "@/context/DemoContext";
import { AuditRecord } from "@/types";
import { Download, MapPin, Calendar, Eye, Trash2 } from "lucide-react";

export default function ReportsPage() {
  const { audits, deleteAudit } = useDemo();
  const [selectedAudit, setSelectedAudit] = useState<AuditRecord | null>(null);
  const [deleteAuditId, setDeleteAuditId] = useState<string | null>(null);

  const auditToDelete = audits.find((a) => a.id === deleteAuditId);

  const triggerDownload = (audit: AuditRecord) => {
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

AUDIT EVALUATION & GROUND READINESS:
------------------------------------
Proposed Activity: ${audit.proposedActivity}
Suitability Rating: ${audit.suitabilityScore}%

RECOMMENDED GROUND ACTIVITY:
----------------------------
Activity: ${audit.betterRecommendation?.activity || audit.proposedActivity}
Impact Score: ${audit.betterRecommendation?.impactScore || audit.suitabilityScore}%

KEY REASONING & EVIDENCE:
-------------------------
${audit.betterRecommendation?.reasoning.map((r, i) => `${i + 1}. ${r}`).join("\n") || "Ground assessment recorded."}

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
  };

  return (
    <DashboardShell title="Audit Reports" greeting="Download and review completed audit reports">
      {audits.length === 0 ? (
        <div className="text-center py-12 bg-[#FFFDF9] dark:bg-[#272318] border border-[#E6E1D6] dark:border-[#3C3628] rounded-2xl text-[#8C7E74]">
          No audit reports available.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {audits.map((audit) => (
            <div
              key={audit.id}
              className="bg-[#FFFDF9] dark:bg-[#272318] border border-[#E6E1D6] dark:border-[#3C3628] rounded-2xl overflow-hidden shadow-warm hover:border-[#D97706]/30 transition-all flex flex-col justify-between"
            >
              <div>
                {/* Illustration */}
                <div className="h-28 overflow-hidden relative">
                  <LocationIllustration type={audit.locationType} className="w-full h-full" />
                  <button
                    type="button"
                    onClick={() => setDeleteAuditId(audit.id)}
                    className="absolute top-2 right-2 p-1.5 rounded-xl bg-white/90 dark:bg-[#272318]/90 border border-[#E65100]/30 text-[#E65100] hover:bg-[#E65100] hover:text-white transition-colors shadow-sm"
                    title="Delete Audit Report"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-4 space-y-3">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-poppins text-sm font-bold text-[#2D241E] dark:text-[#EDE8DF] leading-tight">{audit.locationName}</h3>
                      {audit.status === "recommended"
                        ? <Badge variant="sage" className="text-[10px] shrink-0">Verified</Badge>
                        : <Badge variant="warning" className="text-[10px] shrink-0">Attention</Badge>
                      }
                    </div>
                    <p className="text-xs text-[#665A51] dark:text-[#BFB49F] mt-1 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#3B6244]" /> {audit.address}
                    </p>
                    <p className="text-[11px] text-[#8C7E74] flex items-center gap-1 mt-0.5">
                      <Calendar className="w-3 h-3" /> {audit.visitDate} · {audit.organizationName}
                    </p>
                  </div>
                </div>
              </div>

              {/* Actions: "View Audit" is Primary */}
              <div className="p-4 pt-0">
                <div className="flex gap-2 pt-2 border-t border-[#E6E1D6] dark:border-[#3C3628]">
                  <button
                    type="button"
                    onClick={() => setSelectedAudit(audit)}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#3B6244] text-xs font-semibold text-white hover:bg-[#2D4D34] shadow-warm transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" /> View Audit
                  </button>
                  <button
                    type="button"
                    onClick={() => triggerDownload(audit)}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#D97706] text-xs font-semibold text-white hover:bg-[#B45309] shadow-warm transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" /> Download
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Audit Report Modal */}
      <AuditReportModal
        audit={selectedAudit}
        isOpen={!!selectedAudit}
        onClose={() => setSelectedAudit(null)}
        onDelete={(id) => deleteAudit(id)}
      />

      {/* Confirm Delete Dialog */}
      <ConfirmDeleteModal
        isOpen={!!deleteAuditId}
        title="Delete Audit Report?"
        itemName={auditToDelete?.locationName}
        itemType="audit"
        description="Are you sure you want to delete this audit report? This will remove the audit entry permanently."
        onCancel={() => setDeleteAuditId(null)}
        onConfirm={() => {
          if (deleteAuditId) deleteAudit(deleteAuditId);
          setDeleteAuditId(null);
        }}
      />
    </DashboardShell>
  );
}

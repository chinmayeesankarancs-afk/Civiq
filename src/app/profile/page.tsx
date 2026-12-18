"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { DashboardShell } from "@/components/dashboard/shell";
import { Badge } from "@/components/ui/badge";
import { AuditReportModal } from "@/components/ui/audit-report-modal";
import { ConfirmDeleteModal } from "@/components/ui/confirm-delete-modal";
import { useDemo } from "@/context/DemoContext";
import { AuditRecord } from "@/types";
import { Mail, Phone, MapPin, Edit3, Trash2, Save, X, CheckCircle2, Eye, Sprout, ClipboardList, Recycle } from "lucide-react";

// Illustrated Volunteer Avatar matching Frame 7 reference
const VolunteerAvatarIllustration = () => (
  <svg viewBox="0 0 120 120" fill="none" className="w-full h-full">
    <circle cx="60" cy="60" r="58" fill="#F5EED8" />
    <path d="M20 115C20 90 100 90 100 115V120H20V115Z" fill="#3E5B47" />
    <circle cx="60" cy="54" r="22" fill="#C49067" />
    {/* Dark Hair / Headband */}
    <path d="M38 48C38 32 82 32 82 48C82 38 38 38 38 48Z" fill="#2C241B" />
    <path d="M38 46C45 42 75 42 82 46" stroke="#DFA84B" strokeWidth="4" strokeLinecap="round" />
    {/* Facial features */}
    <circle cx="53" cy="54" r="2.5" fill="#2C241B" />
    <circle cx="67" cy="54" r="2.5" fill="#2C241B" />
    <path d="M54 63C54 63 57 66 60 66C63 66 66 63 66 63" stroke="#2C241B" strokeWidth="2" strokeLinecap="round" />
    {/* Collar */}
    <path d="M48 76L60 84L72 76" stroke="#FAF6EC" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

export default function ProfilePage() {
  const router = useRouter();
  const { audits, deleteAudit, resetDemoData } = useDemo();

  const [editing, setEditing] = useState(false);
  const [showDeleteAccountModal, setShowDeleteAccountModal] = useState(false);
  const [selectedAudit, setSelectedAudit] = useState<AuditRecord | null>(null);
  const [deleteAuditId, setDeleteAuditId] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const [form, setForm] = useState({
    name: "Sarah Priya",
    email: "sarah.priya@example.com",
    username: "volunteer01",
    password: "••••••••",
  });
  const [draft, setDraft] = useState({ ...form });

  const handleSave = () => {
    setForm({ ...draft });
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleConfirmAccountDelete = () => {
    setShowDeleteAccountModal(false);
    resetDemoData();
    router.push("/");
  };

  const completedMissions = 10;
  const totalMissions = 15;
  const progressPct = Math.round((completedMissions / totalMissions) * 100);

  const auditToDelete = audits.find((a) => a.id === deleteAuditId);

  return (
    <DashboardShell title="My Profile" greeting="Volunteer profile & mission history">
      
      {/* Toast Notification */}
      {saved && (
        <div className="fixed top-6 right-6 z-50 bg-[#3E5B47] text-white px-4 py-2.5 rounded-2xl shadow-warm flex items-center gap-2 text-xs font-bold">
          <CheckCircle2 className="w-4 h-4 text-[#F5EED8]" /> Profile saved!
        </div>
      )}

      <div className="max-w-3xl space-y-6">

        {/* ── 1. Profile Top Card (Frame 7 Style) ── */}
        <div className="bg-[#FAF6EC] dark:bg-[#233428] border border-[#E5DCB8] dark:border-[#324838] rounded-3xl p-6 shadow-warm space-y-5">
          <div className="flex items-center justify-between border-b border-[#E5DCB8] dark:border-[#324838] pb-4">
            <h3 className="font-poppins text-lg font-bold text-[#2C241B] dark:text-[#EFEADB]">
              Volunteer Info
            </h3>
            {!editing ? (
              <button
                type="button"
                onClick={() => setEditing(true)}
                className="flex items-center gap-1.5 text-xs font-bold text-[#3E5B47] dark:text-[#6BA07A] hover:underline cursor-pointer"
              >
                <Edit3 className="w-4 h-4" /> Edit
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => setEditing(false)} className="text-xs text-[#8E8170]">
                  Cancel
                </button>
                <button type="button" onClick={handleSave} className="text-xs font-bold text-[#3E5B47]">
                  Save
                </button>
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            {/* Illustrated Female Volunteer Avatar */}
            <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-[#E5DCB8] dark:border-[#38503D] shrink-0 shadow-md">
              <VolunteerAvatarIllustration />
            </div>

            {/* Volunteer details list */}
            <div className="flex-1 w-full space-y-2.5 text-xs">
              <div className="flex items-center justify-between p-2.5 rounded-2xl bg-[#F6F2E8] dark:bg-[#1C2C20] border border-[#E5DCB8] dark:border-[#324838]">
                <span className="text-[#8E8170] font-bold">Volunteer Name</span>
                {editing ? (
                  <input
                    value={draft.name}
                    onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
                    className="bg-[#FAF6EC] dark:bg-[#233428] px-2 py-0.5 rounded border border-[#E5DCB8] font-bold"
                  />
                ) : (
                  <span className="font-bold text-[#2C241B] dark:text-[#EFEADB]">{form.name}</span>
                )}
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-2xl bg-[#F6F2E8] dark:bg-[#1C2C20] border border-[#E5DCB8] dark:border-[#324838]">
                <span className="text-[#8E8170] font-bold">Email</span>
                <span className="font-bold text-[#2C241B] dark:text-[#EFEADB]">{form.email}</span>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-2xl bg-[#F6F2E8] dark:bg-[#1C2C20] border border-[#E5DCB8] dark:border-[#324838]">
                <span className="text-[#8E8170] font-bold">Username</span>
                <span className="font-bold text-[#2C241B] dark:text-[#EFEADB]">{form.username}</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── 2. Progress Bar Section (Frame 7 Style) ── */}
        <div className="bg-[#FAF6EC] dark:bg-[#233428] border border-[#E5DCB8] dark:border-[#324838] rounded-3xl p-6 shadow-warm space-y-3">
          <div className="flex items-center justify-between text-xs">
            <h3 className="font-poppins text-base font-bold text-[#2C241B] dark:text-[#EFEADB]">
              Progress
            </h3>
            <span className="font-bold text-[#3E5B47] dark:text-[#6BA07A]">{progressPct}%</span>
          </div>

          <div className="w-full h-3 bg-[#E8EEDC] dark:bg-[#1C2C20] rounded-full overflow-hidden border border-[#E5DCB8] dark:border-[#324838]">
            <div
              className="h-full bg-[#3E5B47] dark:bg-[#6BA07A] rounded-full transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <p className="text-xs font-semibold text-[#6B5E4F] dark:text-[#B2C4B5] pt-1">
            {completedMissions} / {totalMissions} missions completed
          </p>
        </div>

        {/* ── 3. Missions Completed Cards (Frame 7 Style) ── */}
        <div className="bg-[#FAF6EC] dark:bg-[#233428] border border-[#E5DCB8] dark:border-[#324838] rounded-3xl p-6 shadow-warm space-y-4">
          <h3 className="font-poppins text-base font-bold text-[#2C241B] dark:text-[#EFEADB]">
            Missions Completed
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Site Audits */}
            <div className="p-4 rounded-2xl bg-[#F6F2E8] dark:bg-[#1C2C20] border border-[#E5DCB8] dark:border-[#324838] flex flex-col items-center text-center gap-1.5 shadow-sm">
              <ClipboardList className="w-6 h-6 text-[#3E5B47] dark:text-[#6BA07A]" />
              <p className="font-poppins text-3xl font-extrabold text-[#3E5B47] dark:text-[#6BA07A]">6</p>
              <p className="text-xs font-bold text-[#6B5E4F] dark:text-[#B2C4B5]">Site Audits</p>
            </div>

            {/* Cleanups */}
            <div className="p-4 rounded-2xl bg-[#F5EED8] dark:bg-[#364A3B] border border-[#E5DCB8] dark:border-[#324838] flex flex-col items-center text-center gap-1.5 shadow-sm">
              <Recycle className="w-6 h-6 text-[#DFA84B]" />
              <p className="font-poppins text-3xl font-extrabold text-[#DFA84B]">3</p>
              <p className="text-xs font-bold text-[#6B5E4F] dark:text-[#B2C4B5]">Cleanups</p>
            </div>

            {/* Tree Plantation */}
            <div className="p-4 rounded-2xl bg-[#E8EEDC] dark:bg-[#1C2C20] border border-[#C5D9C4] dark:border-[#324838] flex flex-col items-center text-center gap-1.5 shadow-sm">
              <Sprout className="w-6 h-6 text-[#7D5335] dark:text-[#E8B65A]" />
              <p className="font-poppins text-3xl font-extrabold text-[#7D5335]">1</p>
              <p className="text-xs font-bold text-[#6B5E4F] dark:text-[#B2C4B5]">Tree Plantation</p>
            </div>
          </div>
        </div>

        {/* ── 4. My Audits List with View Audit Primary Button ── */}
        <div className="bg-[#FAF6EC] dark:bg-[#233428] border border-[#E5DCB8] dark:border-[#324838] rounded-3xl p-6 shadow-warm space-y-4">
          <h3 className="font-poppins text-base font-bold text-[#2C241B] dark:text-[#EFEADB]">
            My Recorded Audits
          </h3>

          <div className="space-y-2.5">
            {audits.slice(0, 3).map((audit) => (
              <div
                key={audit.id}
                className="flex items-center justify-between p-3.5 rounded-2xl bg-[#F6F2E8] dark:bg-[#1C2C20] border border-[#E5DCB8] dark:border-[#324838] text-xs"
              >
                <div>
                  <p className="font-bold text-[#2C241B] dark:text-[#EFEADB]">{audit.locationName}</p>
                  <p className="text-[#6B5E4F] dark:text-[#B2C4B5]">{audit.visitDate} · {audit.proposedActivity}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedAudit(audit)}
                  className="px-4 py-2 rounded-xl bg-[#3E5B47] hover:bg-[#2F4737] text-white font-bold text-xs flex items-center gap-1 shadow-sm transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" /> View Audit
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Audit Report Modal */}
      <AuditReportModal
        audit={selectedAudit}
        isOpen={!!selectedAudit}
        onClose={() => setSelectedAudit(null)}
        onDelete={(id) => deleteAudit(id)}
      />

      {/* Account Delete Confirm Modal */}
      <ConfirmDeleteModal
        isOpen={showDeleteAccountModal}
        title="Delete Account Permanently?"
        itemName={form.name}
        itemType="account"
        description="This will permanently delete your volunteer profile and reset your session data. This cannot be undone."
        onCancel={() => setShowDeleteAccountModal(false)}
        onConfirm={handleConfirmAccountDelete}
      />
    </DashboardShell>
  );
}

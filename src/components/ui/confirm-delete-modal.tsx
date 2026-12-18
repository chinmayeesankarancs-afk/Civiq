"use client";

import React from "react";
import { AlertTriangle, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ConfirmDeleteModalProps {
  isOpen: boolean;
  title?: string;
  itemName?: string;
  itemType?: string;
  description?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmDeleteModal: React.FC<ConfirmDeleteModalProps> = ({
  isOpen,
  title = "Confirm Deletion",
  itemName,
  itemType = "item",
  description,
  onConfirm,
  onCancel,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#FFFDF9] dark:bg-[#272318] border border-[#E6E1D6] dark:border-[#3C3628] rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-5 relative">
        <button
          type="button"
          onClick={onCancel}
          className="absolute top-4 right-4 text-[#8C7E74] hover:text-[#2D241E] dark:hover:text-[#EDE8DF] p-1 rounded-full hover:bg-[#FAF8F5] dark:hover:bg-[#302C20] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#FFF3E0] dark:bg-[#3A2A08] border border-[#E65100]/30 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-6 h-6 text-[#E65100]" />
          </div>
          <div>
            <h3 className="font-poppins text-lg font-bold text-[#2D241E] dark:text-[#EDE8DF]">
              {title}
            </h3>
            <p className="text-xs text-[#8C7E74]">Permanent deletion</p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#FAF8F5] dark:bg-[#302C20] border border-[#E6E1D6] dark:border-[#3C3628] text-xs text-[#665A51] dark:text-[#BFB49F] space-y-1.5">
          {itemName && (
            <p className="font-bold text-[#2D241E] dark:text-[#EDE8DF]">
              {itemType.toUpperCase()}: <span className="text-[#E65100]">{itemName}</span>
            </p>
          )}
          <p className="leading-relaxed">
            {description || `Are you sure you want to permanently delete this ${itemType}? This action cannot be undone.`}
          </p>
        </div>

        <div className="flex items-center gap-3 pt-1">
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            className="flex-1 text-xs py-2.5 rounded-xl border-[#E6E1D6] dark:border-[#3C3628] text-[#665A51] dark:text-[#BFB49F] hover:bg-[#FAF8F5] dark:hover:bg-[#302C20]"
          >
            Cancel
          </Button>
          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#E65100] hover:bg-[#BF360C] text-white font-semibold text-xs transition-colors shadow-warm"
          >
            <Trash2 className="w-4 h-4" />
            Delete Permanently
          </button>
        </div>
      </div>
    </div>
  );
};

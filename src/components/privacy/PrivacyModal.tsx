"use client";

import React, { useState } from "react";
import { Lock, Download, Trash2, ShieldCheck, X, AlertTriangle } from "lucide-react";

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExportData: () => Promise<void>;
  onDeleteAccount: () => Promise<void>;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({
  isOpen,
  onClose,
  onExportData,
  onDeleteAccount,
}) => {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleExport = async () => {
    setIsLoading(true);
    try {
      await onExportData();
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    setIsLoading(true);
    try {
      await onDeleteAccount();
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-emerald-100 text-emerald-700">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-slate-900">Privacy &amp; Data Ownership</h3>
              <p className="text-xs text-slate-500">GDPR &amp; HIPAA-inspired user data control</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-slate-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Info */}
        <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-950 flex items-start gap-2.5">
          <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">Your Health Data belongs to YOU:</span> SwasthAI stores your biometrics, daily logs, and medical reports securely. You have the right to export your complete data or permanently erase it anytime.
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          {/* Export JSON */}
          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between">
            <div>
              <h4 className="text-xs font-bold text-slate-900">Export All Health Data (JSON)</h4>
              <p className="text-[11px] text-slate-500">Download complete health profile, daily logs, and lab marker records.</p>
            </div>
            <button
              onClick={handleExport}
              disabled={isLoading}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-semibold text-xs transition-all shadow-sm shrink-0"
            >
              <Download className="w-4 h-4" /> Export JSON
            </button>
          </div>

          {/* Delete Account */}
          <div className="p-4 rounded-xl border border-rose-200 bg-rose-50/50 space-y-3">
            <div>
              <h4 className="text-xs font-bold text-rose-900">Permanent Right-to-be-Forgotten Deletion</h4>
              <p className="text-[11px] text-rose-700">Irreversibly delete your account, biometrics, lab reports, and AI chat history.</p>
            </div>

            {!confirmDelete ? (
              <button
                onClick={() => setConfirmDelete(true)}
                className="flex items-center gap-1.5 px-3.5 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-lg font-semibold text-xs transition-all shadow-sm"
              >
                <Trash2 className="w-4 h-4" /> Delete Account &amp; All Data
              </button>
            ) : (
              <div className="p-3 bg-white border border-rose-300 rounded-lg space-y-2">
                <div className="text-xs font-bold text-rose-900 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-rose-600" /> Are you absolute sure? This action cannot be undone.
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleDelete}
                    disabled={isLoading}
                    className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded font-bold text-xs"
                  >
                    Confirm Permanent Erasure
                  </button>
                  <button
                    onClick={() => setConfirmDelete(false)}
                    className="px-3 py-1.5 bg-slate-200 text-slate-700 rounded font-semibold text-xs"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

import React from "react";
import { AlertCircle } from "lucide-react";

export const MedicalDisclaimer: React.FC = () => {
  return (
    <div className="bg-emerald-50/80 border border-emerald-200/80 rounded-lg p-3 text-xs text-emerald-950 flex items-start gap-2.5 my-3 shadow-sm">
      <AlertCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
      <div>
        <span className="font-semibold text-emerald-900">Preventive Health Notice:</span>{" "}
        SwasthAI provides generalized preventive wellness, nutrition, hydration, and exercise guidance only. It does not provide medical diagnoses, treatment prescriptions, or replace consultation with qualified healthcare professionals.
      </div>
    </div>
  );
};

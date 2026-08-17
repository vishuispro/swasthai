import React from "react";
import { Check } from "lucide-react";

export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: React.ReactNode;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, className = "", checked, onChange, ...props }, ref) => {
    return (
      <label className="inline-flex items-start gap-2.5 cursor-pointer select-none">
        <div className="relative mt-0.5">
          <input
            type="checkbox"
            ref={ref}
            checked={checked}
            onChange={onChange}
            className="sr-only"
            {...props}
          />
          <div
            className={`w-4 h-4 rounded-md border transition-all flex items-center justify-center ${
              checked
                ? "bg-emerald-500 border-emerald-400 text-slate-950"
                : "bg-slate-950 border-slate-700 hover:border-slate-500"
            }`}
          >
            {checked && <Check className="w-3 h-3 stroke-[3]" />}
          </div>
        </div>
        {label && <span className="text-xs text-slate-300 leading-snug">{label}</span>}
      </label>
    );
  }
);

Checkbox.displayName = "Checkbox";

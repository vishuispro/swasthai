import React from "react";

export interface CardProps {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({
  title,
  subtitle,
  children,
  footer,
  className = "",
}) => {
  return (
    <div className={`bg-slate-900 rounded-3xl border border-slate-800 p-6 sm:p-8 shadow-xl text-white ${className}`}>
      {(title || subtitle) && (
        <div className="border-b border-slate-800 pb-4 mb-6">
          {title && <h3 className="text-lg font-extrabold text-white tracking-tight">{title}</h3>}
          {subtitle && <p className="text-xs text-slate-400 mt-1">{subtitle}</p>}
        </div>
      )}
      <div>{children}</div>
      {footer && <div className="mt-6 pt-4 border-t border-slate-800">{footer}</div>}
    </div>
  );
};

import React from "react";
import { Loader2, AlertCircle, FileQuestion, RefreshCw } from "lucide-react";
import { Button } from "./Button";

export const LoadingState: React.FC<{ message?: string }> = ({
  message = "Loading SwasthAI resources...",
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center space-y-4">
      <div className="p-4 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
      <p className="text-xs font-semibold text-slate-300">{message}</p>
    </div>
  );
};

export const EmptyState: React.FC<{
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}> = ({
  title = "No Data Found",
  description = "No items match the requested view.",
  actionLabel,
  onAction,
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center space-y-4 border-2 border-dashed border-slate-800 rounded-3xl bg-slate-950/50">
      <div className="p-4 rounded-2xl bg-slate-800 text-slate-400 border border-slate-700">
        <FileQuestion className="w-8 h-8" />
      </div>
      <div>
        <h4 className="text-base font-bold text-white">{title}</h4>
        <p className="text-xs text-slate-400 max-w-sm mt-1">{description}</p>
      </div>
      {actionLabel && onAction && (
        <Button variant="primary" size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
};

export const ErrorState: React.FC<{
  title?: string;
  message?: string;
  onRetry?: () => void;
}> = ({
  title = "Something went wrong",
  message = "An error occurred while communicating with the server.",
  onRetry,
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center space-y-4 border border-rose-500/30 rounded-3xl bg-rose-500/10 text-rose-200">
      <AlertCircle className="w-8 h-8 text-rose-400" />
      <div>
        <h4 className="text-base font-bold text-rose-100">{title}</h4>
        <p className="text-xs text-rose-300 max-w-md mt-1">{message}</p>
      </div>
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry} leftIcon={<RefreshCw className="w-3.5 h-3.5" />}>
          Try Again
        </Button>
      )}
    </div>
  );
};

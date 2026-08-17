"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Card } from "@/components/ui/Card";
import { LoadingState } from "@/components/ui/States";
import { ShieldCheck, UserCheck, Activity, Layers, Calendar, Sparkles, AlertCircle } from "lucide-react";
import { SessionUser } from "@/types";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<SessionUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => {
        if (!data.authenticated || !data.user) {
          router.replace("/login");
        } else {
          setUser(data.user);
        }
      })
      .catch(() => {
        router.replace("/login");
      })
      .finally(() => setIsLoading(false));
  }, [router]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-between">
        <Navbar />
        <LoadingState message="Verifying session credentials..." />
        <div />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-between selection:bg-emerald-500 selection:text-slate-950">
      <Navbar user={user} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8">
        {/* User Identity & Session Status Header */}
        <div className="bg-slate-900 rounded-3xl border border-slate-800 p-6 sm:p-8 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-slate-950 font-black text-xl flex items-center justify-center shadow-lg shadow-emerald-500/20 shrink-0">
              {user.name.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                  Welcome, {user.name}
                </h1>
                <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-emerald-500/40 flex items-center gap-1">
                  <UserCheck className="w-3 h-3" /> Authenticated Session
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">{user.email}</p>
            </div>
          </div>

          <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800 text-xs text-slate-300 flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
            <div>
              <span className="font-bold text-white block">DPDP Act 2023 Principles</span>
              <span className="text-[11px] text-slate-400">Consent record logged & active</span>
            </div>
          </div>
        </div>

        {/* Phase 1 Operational Foundation Banner */}
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl text-xs text-emerald-200 flex items-start gap-3">
          <Sparkles className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-emerald-300 block mb-0.5">Phase 1 Infrastructure Ready</span>
            PostgreSQL database connection, JWT authentication, Zod payload validation, and DPDP privacy consent logging are operational. Health modules will connect in Phase 2.
          </div>
        </div>

        {/* Modular Extension Plugs (Phase 2 Roadmap Shell) */}
        <div className="space-y-4">
          <h2 className="text-base font-extrabold text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-emerald-400" /> Platform Extension Plugs (Phase 2 Modular Shell)
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card
              title="Health Profile & Assessment"
              subtitle="Phase 2 Extension Plug"
              className="opacity-90 hover:opacity-100 transition-opacity"
            >
              <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2 text-xs text-slate-400">
                <p>Plug point for 20-field biometric health assessment (BMR, TDEE, Macros, Hydration math).</p>
                <div className="text-[11px] font-bold text-slate-500">Status: Awaiting Phase 2 Module</div>
              </div>
            </Card>

            <Card
              title="Adaptive Daily Planner"
              subtitle="Phase 2 Extension Plug"
              className="opacity-90 hover:opacity-100 transition-opacity"
            >
              <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2 text-xs text-slate-400">
                <p>Plug point for PostgreSQL-persisted 24-hour daily timeline & closed-loop recalibration engine.</p>
                <div className="text-[11px] font-bold text-slate-500">Status: Awaiting Phase 2 Module</div>
              </div>
            </Card>

            <Card
              title="Health Twin & Lab Reports"
              subtitle="Phase 2 Extension Plug"
              className="opacity-90 hover:opacity-100 transition-opacity"
            >
              <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2 text-xs text-slate-400">
                <p>Plug point for formula-based lifestyle trends, multi-stage OCR report parser & confidence validator.</p>
                <div className="text-[11px] font-bold text-slate-500">Status: Awaiting Phase 2 Module</div>
              </div>
            </Card>
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-800 py-6 text-center text-xs text-slate-400">
        SwasthAI Phase 1 — Protected Session Shell
      </footer>
    </div>
  );
}

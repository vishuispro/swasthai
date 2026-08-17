"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Activity, ShieldCheck, Lock, Database, ArrowRight, CheckCircle2, UserCheck, HeartPulse } from "lucide-react";
import { SessionUser } from "@/types";

export default function LandingPage() {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => {
        if (data.authenticated && data.user) {
          setUser(data.user);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-between selection:bg-emerald-500 selection:text-slate-950">
      <Navbar user={user} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 my-auto space-y-16">
        {/* Hero Section */}
        <div className="text-center space-y-6 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
            <ShieldCheck className="w-4 h-4" /> Designed with DPDP Act 2023 principles in mind
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Swasth<span className="text-emerald-400">AI</span> Platform Foundation
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            A production-quality, privacy-conscious foundation for personalized preventive health and lifestyle management. Powered by secure PostgreSQL database architecture, Zod input validation, and password hashing.
          </p>

          <div className="flex items-center justify-center gap-4 pt-4 flex-wrap">
            {user ? (
              <Link
                href="/dashboard"
                className="px-6 py-3.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-extrabold text-sm rounded-xl shadow-lg shadow-emerald-500/20 transition-all border border-emerald-400/30 flex items-center gap-2"
              >
                <span>Go to Protected Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            ) : (
              <>
                <Link
                  href="/signup"
                  className="px-6 py-3.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-extrabold text-sm rounded-xl shadow-lg shadow-emerald-500/20 transition-all border border-emerald-400/30 flex items-center gap-2"
                >
                  <span>Create Account</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/login"
                  className="px-6 py-3.5 bg-slate-900 hover:bg-slate-800 text-slate-200 font-extrabold text-sm rounded-xl border border-slate-800 transition-all"
                >
                  Sign In
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-slate-900 rounded-3xl border border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-bold">
              <Database className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">PostgreSQL Database Engine</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Configured exclusively for PostgreSQL using Prisma ORM with strict entity relations, foreign key cascades, and indexes.
            </p>
          </div>

          <div className="p-6 bg-slate-900 rounded-3xl border border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-400 border border-teal-500/30 flex items-center justify-center font-bold">
              <Lock className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">Production Auth Security</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Bcrypt 12-round password hashing, HttpOnly JWT cookies (`SameSite=Strict`), Zod input validation, and IP rate-limiting.
            </p>
          </div>

          <div className="p-6 bg-slate-900 rounded-3xl border border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">DPDP Act 2023 Principles</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Itemized consent record management, purpose limitation, audit logging, data export API, and permanent right-to-be-forgotten erasure.
            </p>
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-800 py-6 text-center text-xs text-slate-400">
        <p>SwasthAI Platform Foundation — Phase 1 Implementation</p>
      </footer>
    </div>
  );
}

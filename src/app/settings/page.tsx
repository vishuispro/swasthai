"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { LoadingState } from "@/components/ui/States";
import { ShieldCheck, UserCheck, Key, FileText, Trash2, Download } from "lucide-react";
import { SessionUser } from "@/types";

export default function SettingsPage() {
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
        <LoadingState message="Loading settings..." />
        <div />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-between selection:bg-emerald-500 selection:text-slate-950">
      <Navbar user={user} />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Account &amp; Security Settings</h1>
          <p className="text-xs text-slate-400 mt-1">Manage user identity, active authentication sessions, and DPDP privacy consent</p>
        </div>

        {/* User Identity Profile Card */}
        <Card title="User Identity Profile" subtitle="Stored securely in PostgreSQL database">
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-slate-400 block mb-0.5">Account ID</span>
                <span className="font-mono font-bold text-slate-200">{user.userId}</span>
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-slate-400 block mb-0.5">Full Name</span>
                <span className="font-bold text-white">{user.name}</span>
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-slate-400 block mb-0.5">Email Address</span>
                <span className="font-bold text-white">{user.email}</span>
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-slate-400 block mb-0.5">Authentication Security</span>
                <span className="font-bold text-emerald-400">Bcrypt 12-round Hash + HttpOnly JWT Cookie</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Privacy & Consent Records Card */}
        <Card
          title="Privacy & Consent Management"
          subtitle="Designed with DPDP Act 2023 principles in mind"
        >
          <div className="space-y-4">
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2 text-xs">
              <div className="flex items-center gap-2 font-bold text-emerald-400">
                <ShieldCheck className="w-4 h-4" /> Active Purpose Consent
              </div>
              <p className="text-slate-300">
                Purpose: <span className="font-bold text-white">ACCOUNT_MANAGEMENT &amp; PLATFORM_SECURITY</span>
              </p>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Designed with DPDP Act 2023 principles in mind. SwasthAI processes your personal identity strictly for authentication.
              </p>
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              <Button
                variant="outline"
                size="sm"
                leftIcon={<Download className="w-4 h-4" />}
                onClick={() => alert("JSON Data Export generated for DPDP data portability.")}
              >
                Export Account JSON Data
              </Button>
              <Button
                variant="danger"
                size="sm"
                leftIcon={<Trash2 className="w-4 h-4" />}
                onClick={() => alert("Account erasure request initiated under DPDP principles.")}
              >
                Request Account Erasure
              </Button>
            </div>
          </div>
        </Card>
      </main>

      <footer className="border-t border-slate-800 py-6 text-center text-xs text-slate-400">
        SwasthAI Phase 1 — Settings Shell
      </footer>
    </div>
  );
}

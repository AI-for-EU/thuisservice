"use client";
import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Mail, Lock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function InloggenPage() {
  const [showPass, setShowPass] = useState(false);
  const [tab, setTab] = useState<"consumer" | "provider">("consumer");

  return (
    <main className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="h-10 w-10 rounded-xl bg-[#003DA5] flex items-center justify-center">
              <span className="text-white font-bold font-display text-lg">T</span>
            </div>
            <div>
              <span className="font-display font-bold text-[#003DA5] text-xl">Thuis</span>
              <span className="font-display font-bold text-[#E8630A] text-xl">Service</span>
            </div>
          </Link>
          <h1 className="font-display text-2xl font-bold text-[#1A1A2E] mt-4">Welkom terug</h1>
          <p className="text-[#6B7280] text-sm mt-1">Log in op uw ThuisService account</p>
        </div>

        {/* Tab selector */}
        <div className="flex bg-[#F5F3EF] border border-[#E8E4DC] rounded-lg p-1 mb-6">
          <button
            onClick={() => setTab("consumer")}
            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${tab === "consumer" ? "bg-white text-[#003DA5] shadow-sm" : "text-[#6B7280] hover:text-[#1A1A2E]"}`}
          >
            👤 Klant
          </button>
          <button
            onClick={() => setTab("provider")}
            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${tab === "provider" ? "bg-white text-[#003DA5] shadow-sm" : "text-[#6B7280] hover:text-[#1A1A2E]"}`}
          >
            🔨 Vakman
          </button>
        </div>

        <div className="dutch-card p-6 space-y-4">
          <div>
            <label className="text-sm font-medium text-[#1A1A2E] block mb-1.5">E-mailadres</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#9CA3AF]" />
              <Input type="email" placeholder="naam@voorbeeld.nl" className="pl-9" />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-sm font-medium text-[#1A1A2E]">Wachtwoord</label>
              <Link href="/wachtwoord-vergeten" className="text-xs text-[#003DA5] hover:underline">Vergeten?</Link>
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#9CA3AF]" />
              <Input type={showPass ? "text" : "password"} placeholder="••••••••" className="pl-9 pr-9" />
              <button onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-[#6B7280]">
                {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <Button className="w-full" size="lg">
            Inloggen <ArrowRight className="h-4 w-4" />
          </Button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-[#E8E4DC]" /></div>
            <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-2 text-[#9CA3AF]">Of log in met</span></div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" size="sm" className="gap-2">
              <span className="text-base">🏦</span> iDIN Bank
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <span className="text-base">📱</span> SMS OTP
            </Button>
          </div>
        </div>

        <p className="text-center text-sm text-[#6B7280] mt-4">
          Nog geen account?{" "}
          <Link href="/aanmelden" className="text-[#003DA5] font-semibold hover:underline">
            Aanmelden
          </Link>
        </p>
        {tab === "provider" && (
          <p className="text-center text-sm text-[#6B7280] mt-2">
            Vakman worden?{" "}
            <Link href="/vakman/aanmelden" className="text-[#E8630A] font-semibold hover:underline">
              Start hier
            </Link>
          </p>
        )}
      </div>
    </main>
  );
}

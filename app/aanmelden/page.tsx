"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowLeft, Phone, User, Mail, MapPin, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PostcodeInput } from "@/components/postcode-input";
import { Progress } from "@/components/ui/progress";

const STEPS = ["Telefoon", "Persoonlijk", "Adres", "Klaar"];

export default function AanmeldenPage() {
  const [step, setStep] = useState(0);
  const [postcode, setPostcode] = useState("");

  return (
    <main className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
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
          <h1 className="font-display text-2xl font-bold text-[#1A1A2E] mt-4">Account aanmaken</h1>
          <p className="text-[#6B7280] text-sm mt-1">Gratis • Geen verplichtingen</p>
        </div>

        {/* Progress */}
        <div className="mb-6">
          <div className="flex items-center justify-between text-xs text-[#6B7280] mb-2">
            {STEPS.map((s, i) => (
              <span key={s} className={i <= step ? "text-[#003DA5] font-semibold" : ""}>{s}</span>
            ))}
          </div>
          <Progress value={((step + 1) / STEPS.length) * 100} />
        </div>

        <div className="dutch-card p-6">
          {step === 0 && (
            <div className="space-y-4">
              <div className="text-center mb-2">
                <Phone className="h-8 w-8 text-[#003DA5] mx-auto mb-2" />
                <h2 className="font-semibold text-[#1A1A2E]">Telefoonnummer</h2>
                <p className="text-xs text-[#6B7280] mt-1">Wij sturen u een verificatiecode via SMS</p>
              </div>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[#6B7280] font-mono">+31</span>
                <Input type="tel" placeholder="6 12 34 56 78" className="pl-12 font-mono" />
              </div>
              <Input type="text" placeholder="SMS code (bijv. 123456)" className="font-mono tracking-widest text-center" maxLength={6} />
              <Button className="w-full" onClick={() => setStep(1)}>Code verifiëren <ArrowRight className="h-4 w-4" /></Button>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <div className="text-center mb-2">
                <User className="h-8 w-8 text-[#003DA5] mx-auto mb-2" />
                <h2 className="font-semibold text-[#1A1A2E]">Uw gegevens</h2>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-[#6B7280] block mb-1">Voornaam</label>
                  <Input placeholder="Jan" />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#6B7280] block mb-1">Achternaam</label>
                  <Input placeholder="de Vries" />
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-[#6B7280] block mb-1">E-mailadres</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#9CA3AF]" />
                  <Input type="email" placeholder="jan@voorbeeld.nl" className="pl-9" />
                </div>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep(0)}><ArrowLeft className="h-4 w-4" /></Button>
                <Button className="flex-1" onClick={() => setStep(2)}>Doorgaan <ArrowRight className="h-4 w-4" /></Button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="text-center mb-2">
                <MapPin className="h-8 w-8 text-[#003DA5] mx-auto mb-2" />
                <h2 className="font-semibold text-[#1A1A2E]">Uw adres</h2>
                <p className="text-xs text-[#6B7280] mt-1">Zodat wij vakmannen in uw buurt kunnen tonen</p>
              </div>
              <div>
                <label className="text-xs font-medium text-[#6B7280] block mb-1">Postcode</label>
                <PostcodeInput value={postcode} onChange={setPostcode} />
              </div>
              <div>
                <label className="text-xs font-medium text-[#6B7280] block mb-1">Adres</label>
                <Input placeholder="Straatnaam 123" />
              </div>
              <div>
                <label className="text-xs font-medium text-[#6B7280] block mb-1">Type woning</label>
                <div className="grid grid-cols-2 gap-2">
                  {["Appartement", "Tussenwoning", "Hoekwoning", "Vrijstaand"].map((t) => (
                    <button key={t} className="flex items-center gap-2 p-2.5 border border-[#E8E4DC] rounded-lg text-xs font-medium text-[#6B7280] hover:border-[#003DA5] hover:text-[#003DA5] transition-colors">
                      <Home className="h-3.5 w-3.5" /> {t}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep(1)}><ArrowLeft className="h-4 w-4" /></Button>
                <Button className="flex-1" onClick={() => setStep(3)}>Aanmelden <ArrowRight className="h-4 w-4" /></Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="text-center space-y-4 py-4">
              <div className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center mx-auto">
                <span className="text-3xl">🎉</span>
              </div>
              <h2 className="font-display font-bold text-xl text-[#1A1A2E]">Welkom bij ThuisService!</h2>
              <p className="text-[#6B7280] text-sm">
                Uw account is aangemaakt. U kunt nu direct vakmannen boeken in uw buurt.
              </p>
              <Link href="/welkom"><Button className="w-full">Naar mijn dashboard <ArrowRight className="h-4 w-4" /></Button></Link>
            </div>
          )}
        </div>

        <p className="text-center text-sm text-[#6B7280] mt-4">
          Al een account?{" "}
          <Link href="/inloggen" className="text-[#003DA5] font-semibold hover:underline">Inloggen</Link>
        </p>
        <p className="text-center text-xs text-[#9CA3AF] mt-2">
          Vakman?{" "}
          <Link href="/vakman/aanmelden" className="text-[#E8630A] hover:underline">Aanmelden als vakman</Link>
        </p>
      </div>
    </main>
  );
}

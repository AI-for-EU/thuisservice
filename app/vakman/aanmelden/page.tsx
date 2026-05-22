"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowLeft, CheckCircle, Upload, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { SERVICE_CATEGORIES, KITS } from "@/lib/data/services";
import { formatEuro } from "@/lib/utils";

const STEPS = ["KvK & ID", "Categorie", "Vaardigheidsbewijs", "Kit bestellen", "Klaar"];

export default function VakmanAanmeldenPage() {
  const [step, setStep] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [selectedKit, setSelectedKit] = useState<string>("");

  const categoryKits = KITS.filter((k) => k.category === selectedCategory);

  return (
    <main className="min-h-[80vh] bg-[#F5F3EF] flex items-start justify-center px-4 py-12">
      <div className="w-full max-w-2xl">
        {/* Header */}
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
          <h1 className="font-display text-2xl font-bold text-[#1A1A2E] mt-4">Aanmelden als vakman</h1>
          <p className="text-[#6B7280] text-sm mt-1">Stap {step + 1} van {STEPS.length}</p>
        </div>

        {/* Progress */}
        <div className="mb-6">
          <div className="flex justify-between text-xs text-[#6B7280] mb-2">
            {STEPS.map((s, i) => (
              <span key={s} className={i <= step ? "text-[#003DA5] font-semibold" : ""}>{s}</span>
            ))}
          </div>
          <Progress value={((step + 1) / STEPS.length) * 100} />
        </div>

        <div className="dutch-card p-6">
          {/* Step 0: KvK */}
          {step === 0 && (
            <div className="space-y-5">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Building2 className="h-4 w-4 text-[#003DA5]" />
                  <label className="text-sm font-medium text-[#1A1A2E]">KvK nummer</label>
                </div>
                <Input placeholder="12345678" maxLength={8} className="font-mono" />
                <p className="text-xs text-[#9CA3AF] mt-1">8-cijferig Kamer van Koophandel nummer</p>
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
                <label className="text-xs font-medium text-[#6B7280] block mb-1">Telefoonnummer (+31)</label>
                <Input placeholder="6 12 34 56 78" className="font-mono" />
              </div>
              <div>
                <label className="text-xs font-medium text-[#6B7280] block mb-1">E-mailadres</label>
                <Input type="email" placeholder="jan@bedrijf.nl" />
              </div>
              <div>
                <label className="text-xs font-medium text-[#6B7280] block mb-1.5">ID document uploaden</label>
                <div className="border-2 border-dashed border-[#E8E4DC] rounded-lg p-6 text-center hover:border-[#003DA5]/40 transition-colors cursor-pointer">
                  <Upload className="h-6 w-6 text-[#9CA3AF] mx-auto mb-2" />
                  <p className="text-sm text-[#6B7280]">Klik om te uploaden of sleep hier naartoe</p>
                  <p className="text-xs text-[#9CA3AF] mt-1">Paspoort, rijbewijs of verblijfsvergunning</p>
                </div>
              </div>
              <Button className="w-full" onClick={() => setStep(1)}>Controleren & Doorgaan <ArrowRight className="h-4 w-4" /></Button>
            </div>
          )}

          {/* Step 1: Category */}
          {step === 1 && (
            <div className="space-y-5">
              <div>
                <h2 className="font-semibold text-[#1A1A2E] mb-1">Selecteer uw dienst(en)</h2>
                <p className="text-xs text-[#6B7280] mb-4">U kunt meerdere categorieen selecteren. Per categorie vereisen wij een specifieke vaardigheidsbeoordeling.</p>
                <div className="grid grid-cols-2 gap-2">
                  {SERVICE_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`flex items-center gap-2 p-3 rounded-lg border text-left transition-all text-sm ${
                        selectedCategory === cat.id
                          ? "border-[#003DA5] bg-[#003DA5]/5 text-[#003DA5]"
                          : "border-[#E8E4DC] hover:border-[#003DA5]/40 text-[#1A1A2E]"
                      }`}
                    >
                      <span className="text-base">{cat.icon}</span>
                      <span className="font-medium text-xs">{cat.name}</span>
                      {selectedCategory === cat.id && <CheckCircle className="h-3.5 w-3.5 ml-auto shrink-0" />}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep(0)}><ArrowLeft className="h-4 w-4" /></Button>
                <Button className="flex-1" disabled={!selectedCategory} onClick={() => setStep(2)}>Doorgaan <ArrowRight className="h-4 w-4" /></Button>
              </div>
            </div>
          )}

          {/* Step 2: Skill assessment */}
          {step === 2 && (
            <div className="space-y-5">
              <div>
                <h2 className="font-semibold text-[#1A1A2E] mb-1">Vaardigheidsbeoordeling</h2>
                <p className="text-xs text-[#6B7280] mb-4">Upload uw certificaten en relevante documenten</p>
                {[
                  { label: "Vakdiploma / certificaat", required: true },
                  { label: "VOG (Verklaring Omtrent Gedrag)", required: true },
                  { label: "Beroepsaansprakelijkheidsverzekering", required: false },
                  { label: "Portfolio (voor/na fotos)", required: false },
                ].map(({ label, required }) => (
                  <div key={label} className="mb-3">
                    <div className="flex items-center gap-1 mb-1">
                      <label className="text-xs font-medium text-[#1A1A2E]">{label}</label>
                      {required && <span className="text-red-500 text-xs">*</span>}
                    </div>
                    <div className="border-2 border-dashed border-[#E8E4DC] rounded-lg p-3 text-center hover:border-[#003DA5]/40 transition-colors cursor-pointer flex items-center gap-2 justify-center">
                      <Upload className="h-4 w-4 text-[#9CA3AF]" />
                      <span className="text-xs text-[#6B7280]">Bestand uploaden (PDF, JPG, PNG)</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="bg-[#FFF8F3] border border-[#E8630A]/20 rounded-lg p-3">
                <p className="text-xs text-[#E8630A] font-semibold mb-1">Let op</p>
                <p className="text-xs text-[#6B7280]">Onze IBAN betaalrekening vereist een geldig IBAN nummer. Uw eerste boeking mag pas plaatsvinden na goedkeuring.</p>
              </div>
              <div>
                <label className="text-xs font-medium text-[#6B7280] block mb-1">IBAN rekeningnummer</label>
                <Input placeholder="NL91 ABNA 0417 1643 00" className="font-mono" />
              </div>
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep(1)}><ArrowLeft className="h-4 w-4" /></Button>
                <Button className="flex-1" onClick={() => setStep(3)}>Doorgaan <ArrowRight className="h-4 w-4" /></Button>
              </div>
            </div>
          )}

          {/* Step 3: Kit */}
          {step === 3 && (
            <div className="space-y-5">
              <div>
                <h2 className="font-semibold text-[#1A1A2E] mb-1">Kies uw starterskit</h2>
                <p className="text-xs text-[#6B7280] mb-4">Eenmalige aankoop vereist voordat u live gaat. Inbegrepen: ThuisService-gebrandmerkte uitrusting.</p>
                {(categoryKits.length > 0 ? categoryKits : KITS.slice(0, 2)).map((kit) => (
                  <div
                    key={kit.id}
                    onClick={() => setSelectedKit(kit.id)}
                    className={`border rounded-lg p-4 cursor-pointer transition-all mb-3 ${
                      selectedKit === kit.id ? "border-[#003DA5] bg-[#003DA5]/5" : "border-[#E8E4DC] hover:border-[#003DA5]/30"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-sm text-[#1A1A2E]">{kit.name}</h3>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-[#003DA5]">{formatEuro(kit.price)}</span>
                        {selectedKit === kit.id && <CheckCircle className="h-4 w-4 text-[#003DA5]" />}
                      </div>
                    </div>
                    <p className="text-xs text-[#6B7280]">{kit.contents.slice(0, 3).join(" • ")}{kit.contents.length > 3 ? ` + ${kit.contents.length - 3} meer` : ""}</p>
                    <p className="text-xs text-[#E8630A] mt-1">Levering in {kit.deliveryDays} werkdagen</p>
                  </div>
                ))}
              </div>
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep(2)}><ArrowLeft className="h-4 w-4" /></Button>
                <Button className="flex-1" disabled={!selectedKit} onClick={() => setStep(4)}>Bestellen & Afronden <ArrowRight className="h-4 w-4" /></Button>
              </div>
            </div>
          )}

          {/* Step 4: Done */}
          {step === 4 && (
            <div className="text-center space-y-4 py-6">
              <div className="h-20 w-20 rounded-full bg-green-100 flex items-center justify-center mx-auto">
                <span className="text-4xl">🎉</span>
              </div>
              <h2 className="font-display font-bold text-2xl text-[#1A1A2E]">Aanvraag ingediend!</h2>
              <p className="text-[#6B7280] leading-relaxed">
                Uw aanvraag is ontvangen en wordt binnen <strong>48–72 uur</strong> beoordeeld door ons team.
                U ontvangt een e-mail en SMS bij goedkeuring.
              </p>
              <div className="bg-[#F5F3EF] rounded-lg p-4 text-left">
                <p className="text-xs font-semibold text-[#6B7280] mb-2">VOLGENDE STAPPEN</p>
                {["Admin beoordeelt uw documenten", "Kit wordt verzonden bij goedkeuring", "U ontvangt toegang tot het vakman-dashboard", "Eerste boekingen beschikbaar"].map((s, i) => (
                  <div key={s} className="flex items-center gap-2 text-sm text-[#1A1A2E] mb-1">
                    <span className="h-5 w-5 rounded-full bg-[#003DA5] text-white text-xs flex items-center justify-center shrink-0">{i + 1}</span>
                    {s}
                  </div>
                ))}
              </div>
              <Link href="/vakman/dashboard"><Button className="w-full">Naar vakman dashboard</Button></Link>
            </div>
          )}
        </div>

        <p className="text-center text-xs text-[#9CA3AF] mt-4">
          Al een account?{" "}
          <Link href="/inloggen" className="text-[#003DA5] hover:underline">Inloggen</Link>
        </p>
      </div>
    </main>
  );
}

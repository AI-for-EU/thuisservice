"use client";
import { useState } from "react";
import { useParams } from "next/navigation";
import { ArrowRight, ArrowLeft, Calendar, Clock, MapPin, CreditCard, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { ProviderCard } from "@/components/provider-card";
import { PostcodeInput } from "@/components/postcode-input";
import { SERVICE_CATEGORIES } from "@/lib/data/services";
import { MOCK_PROVIDERS } from "@/lib/data/providers";
import { formatEuro, SLOT_LABELS } from "@/lib/utils";

const STEPS = ["Dienst", "Locatie", "Datum & Tijd", "Vakman", "Betaling", "Bevestigd"];

const PAYMENT_METHODS = [
  { id: "ideal", label: "iDEAL", emoji: "🏦", desc: "Aanbevolen voor Nederland" },
  { id: "creditcard", label: "Creditcard", emoji: "💳", desc: "Visa / Mastercard" },
  { id: "klarna", label: "Klarna Achteraf", emoji: "🟢", desc: "Betaal binnen 30 dagen" },
];

export default function BookingWizardPage() {
  const params = useParams();
  const categorySlug = params?.category as string;
  const category = SERVICE_CATEGORIES.find((c) => c.id === categorySlug);

  const [step, setStep] = useState(0);
  const [selectedService, setSelectedService] = useState<string>("");
  const [postcode, setPostcode] = useState("");
  const [address, setAddress] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedSlot, setSelectedSlot] = useState<string>("");
  const [selectedProvider, setSelectedProvider] = useState<string>("");
  const [paymentMethod, setPaymentMethod] = useState("ideal");
  const [description, setDescription] = useState("");

  if (!category) return <div className="max-w-2xl mx-auto px-4 py-12 text-center"><p>Categorie niet gevonden</p></div>;

  const providers = MOCK_PROVIDERS.filter((p) => p.categories.includes(categorySlug as never));
  const service = category.services.find((s) => s.id === selectedService) || category.services[0];
  const provider = MOCK_PROVIDERS.find((p) => p.id === selectedProvider);

  const total = service ? service.priceFrom + (selectedSlot === "morning" ? 0 : 0) : 0;

  return (
    <main className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-6">
        <h1 className="font-display text-xl font-bold text-[#1A1A2E] mb-1">{category.name} boeken</h1>
        <div className="flex justify-between text-xs text-[#6B7280] mb-2">
          {STEPS.map((s, i) => <span key={s} className={i <= step ? "text-[#003DA5] font-semibold" : ""}>{s}</span>)}
        </div>
        <Progress value={((step + 1) / STEPS.length) * 100} />
      </div>

      <div className="dutch-card p-6">
        {/* Step 0: Select service */}
        {step === 0 && (
          <div className="space-y-4">
            <h2 className="font-semibold text-[#1A1A2E]">Welke dienst heeft u nodig?</h2>
            <div className="space-y-2">
              {category.services.map((s) => (
                <div
                  key={s.id}
                  onClick={() => setSelectedService(s.id)}
                  className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-all ${
                    selectedService === s.id ? "border-[#003DA5] bg-[#003DA5]/5" : "border-[#E8E4DC] hover:border-[#003DA5]/30"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{s.icon}</span>
                    <div>
                      <p className="font-medium text-sm text-[#1A1A2E]">{s.name}</p>
                      {s.popular && <span className="text-[10px] text-[#E8630A] font-semibold">Populair</span>}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className="font-mono text-sm font-bold text-[#003DA5]">{formatEuro(s.priceFrom)}</p>
                      <p className="text-[10px] text-[#9CA3AF]">{s.unit}</p>
                    </div>
                    {selectedService === s.id && <CheckCircle className="h-4 w-4 text-[#003DA5]" />}
                  </div>
                </div>
              ))}
            </div>
            <div>
              <label className="text-xs font-medium text-[#6B7280] block mb-1">Beschrijving (optioneel)</label>
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="w-full input-field resize-none text-sm" rows={3} placeholder={`Beschrijf uw ${category.name} probleem...`} />
            </div>
            <Button className="w-full" disabled={!selectedService} onClick={() => setStep(1)}>Doorgaan <ArrowRight className="h-4 w-4" /></Button>
          </div>
        )}

        {/* Step 1: Location */}
        {step === 1 && (
          <div className="space-y-4">
            <h2 className="font-semibold text-[#1A1A2E]">Waar moet de dienst plaatsvinden?</h2>
            <div>
              <label className="text-xs font-medium text-[#6B7280] block mb-1">Postcode</label>
              <PostcodeInput value={postcode} onChange={setPostcode} />
            </div>
            <div>
              <label className="text-xs font-medium text-[#6B7280] block mb-1">Adres</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#9CA3AF]" />
                <Input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Straatnaam en huisnummer" className="pl-9" />
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(0)}><ArrowLeft className="h-4 w-4" /></Button>
              <Button className="flex-1" disabled={!postcode || !address} onClick={() => setStep(2)}>Doorgaan <ArrowRight className="h-4 w-4" /></Button>
            </div>
          </div>
        )}

        {/* Step 2: Date & time */}
        {step === 2 && (
          <div className="space-y-4">
            <h2 className="font-semibold text-[#1A1A2E]">Wanneer moet de dienst plaatsvinden?</h2>
            <div>
              <label className="text-xs font-medium text-[#6B7280] block mb-1.5">Datum</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#9CA3AF]" />
                <Input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} className="pl-9" min={new Date().toISOString().split("T")[0]} />
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-[#6B7280] block mb-1.5">Tijdslot</label>
              <div className="space-y-2">
                {(Object.entries(SLOT_LABELS) as [string, string][]).map(([key, label]) => (
                  <div
                    key={key}
                    onClick={() => setSelectedSlot(key)}
                    className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
                      selectedSlot === key ? "border-[#003DA5] bg-[#003DA5]/5" : "border-[#E8E4DC] hover:border-[#003DA5]/30"
                    }`}
                  >
                    <Clock className={`h-4 w-4 ${selectedSlot === key ? "text-[#003DA5]" : "text-[#9CA3AF]"}`} />
                    <span className={`text-sm font-medium ${selectedSlot === key ? "text-[#003DA5]" : "text-[#1A1A2E]"}`}>{label}</span>
                    {selectedSlot === key && <CheckCircle className="h-4 w-4 text-[#003DA5] ml-auto" />}
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-[#F5F3EF] rounded-lg p-3 text-xs text-[#6B7280]">
              <strong className="text-[#E8630A]">⚡ Express optie:</strong> Vandaag boeken = +€10 toeslag voor dezelfde-dag service
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(1)}><ArrowLeft className="h-4 w-4" /></Button>
              <Button className="flex-1" disabled={!selectedDate || !selectedSlot} onClick={() => setStep(3)}>Doorgaan <ArrowRight className="h-4 w-4" /></Button>
            </div>
          </div>
        )}

        {/* Step 3: Choose provider */}
        {step === 3 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-[#1A1A2E]">Kies uw vakman</h2>
              <span className="text-xs text-[#6B7280]">{providers.length} beschikbaar</span>
            </div>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {providers.map((p) => (
                <div
                  key={p.id}
                  onClick={() => setSelectedProvider(p.id)}
                  className={`border rounded-lg p-3 cursor-pointer transition-all ${
                    selectedProvider === p.id ? "border-[#003DA5] bg-[#003DA5]/5" : "border-[#E8E4DC] hover:border-[#003DA5]/30"
                  }`}
                >
                  <ProviderCard provider={p} service={service} />
                </div>
              ))}
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(2)}><ArrowLeft className="h-4 w-4" /></Button>
              <Button className="flex-1" disabled={!selectedProvider} onClick={() => setStep(4)}>Doorgaan <ArrowRight className="h-4 w-4" /></Button>
            </div>
          </div>
        )}

        {/* Step 4: Payment */}
        {step === 4 && (
          <div className="space-y-4">
            <h2 className="font-semibold text-[#1A1A2E]">Bevestig en betaal</h2>

            {/* Order summary */}
            <div className="bg-[#F5F3EF] rounded-lg p-4 space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-[#6B7280]">Dienst</span><span className="font-medium">{service?.name}</span></div>
              <div className="flex justify-between"><span className="text-[#6B7280]">Vakman</span><span className="font-medium">{provider?.name}</span></div>
              <div className="flex justify-between"><span className="text-[#6B7280]">Datum</span><span className="font-medium">{selectedDate} • {SLOT_LABELS[selectedSlot as keyof typeof SLOT_LABELS]}</span></div>
              <div className="flex justify-between"><span className="text-[#6B7280]">Adres</span><span className="font-medium">{address}, {postcode}</span></div>
              <div className="border-t border-[#E8E4DC] pt-2 flex justify-between font-bold">
                <span>Totaal</span>
                <span className="font-mono text-[#003DA5]">{formatEuro(total)}</span>
              </div>
              <div className="flex justify-between text-green-600 font-semibold text-xs">
                <span>Platformkosten</span><span>€0,00</span>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-[#6B7280] block mb-2">BETAALMETHODE</label>
              <div className="space-y-2">
                {PAYMENT_METHODS.map((pm) => (
                  <div
                    key={pm.id}
                    onClick={() => setPaymentMethod(pm.id)}
                    className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
                      paymentMethod === pm.id ? "border-[#003DA5] bg-[#003DA5]/5" : "border-[#E8E4DC] hover:border-[#003DA5]/30"
                    }`}
                  >
                    <span className="text-xl">{pm.emoji}</span>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-[#1A1A2E]">{pm.label}</p>
                      <p className="text-xs text-[#9CA3AF]">{pm.desc}</p>
                    </div>
                    <CreditCard className={`h-4 w-4 ${paymentMethod === pm.id ? "text-[#003DA5]" : "text-[#9CA3AF]"}`} />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(3)}><ArrowLeft className="h-4 w-4" /></Button>
              <Button className="flex-1" onClick={() => setStep(5)}>Boeking bevestigen ✓</Button>
            </div>
          </div>
        )}

        {/* Step 5: Confirmed */}
        {step === 5 && (
          <div className="text-center space-y-4 py-6">
            <div className="h-20 w-20 rounded-full bg-green-100 flex items-center justify-center mx-auto">
              <CheckCircle className="h-10 w-10 text-green-600" />
            </div>
            <h2 className="font-display font-bold text-2xl text-[#1A1A2E]">Boeking bevestigd!</h2>
            <p className="text-[#6B7280] text-sm leading-relaxed">
              {provider?.name} is geboekt voor <strong>{service?.name}</strong> op <strong>{selectedDate}</strong>.
              U ontvangt een bevestiging via SMS en e-mail.
            </p>
            <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-xs text-green-700">
              💚 <strong>€0 platformkosten</strong> — 100% van {formatEuro(total)} gaat rechtstreeks naar {provider?.name?.split(" ")[0]}
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => { setStep(0); setSelectedProvider(""); }}>Nog een boeken</Button>
              <a href="/dashboard/boekingen" className="flex-1"><Button className="w-full">Mijn boekingen</Button></a>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

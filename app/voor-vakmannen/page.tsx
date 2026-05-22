import Link from "next/link";
import { CheckCircle, TrendingUp, Shield, Star, Package, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { KITS } from "@/lib/data/services";
import { formatEuro } from "@/lib/utils";

const VERIFICATION_STEPS = [
  { step: 1, icon: Shield, title: "KvK & Identiteitsverificatie", desc: "Real-time KvK nummerchecking. Uploaden van ID-bewijs. Optioneel iDIN bankvericatie." },
  { step: 2, icon: CheckCircle, title: "VOG Achtergrondcheck", desc: "Verklaring Omtrent Gedrag vereist voor alle huisbezoekdiensten. Geldig voor 12 maanden op ons platform." },
  { step: 3, icon: Star, title: "Vaardigheidsbeoordeling", desc: "Categorie-specifieke quiz, videodemonstratie en certificaatupload. Bewijs uw vakmanschap." },
  { step: 4, icon: Package, title: "Starterskit bestellen", desc: "Eenmalige aankoop van professioneel materiaal. Leveringstijd 3–5 werkdagen." },
  { step: 5, icon: Clock, title: "Admin review (48–72u)", desc: "Ons team controleert uw aanvraag. U ontvangt goedkeuring per e-mail en SMS." },
  { step: 6, icon: TrendingUp, title: "Begin met verdienen!", desc: "Ontvang direct boekingsverzoeken in uw regio. 100% van uw tarief gaat naar u." },
];

export default function VoorVakmannenPage() {
  return (
    <main>
      <section className="bg-[#1A1A2E] text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <div className="badge-orange mb-4 w-fit">Voor vakprofessionals</div>
              <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
                Verdien meer.<br /><span className="text-[#E8630A]">Geen commissie.</span>
              </h1>
              <p className="text-white/70 text-lg leading-relaxed mb-6">
                Sluit u aan bij het enige Nederlandse platform dat geen commissie per boeking inhoudt. U betaalt eenmalig voor uw professionele starterskit — daarna zijn alle inkomsten van u.
              </p>
              <div className="flex gap-3">
                <Link href="/vakman/aanmelden"><Button variant="secondary" size="lg">Aanmelden als vakman</Button></Link>
                <a href="#kits"><Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">Kits bekijken</Button></a>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: TrendingUp, label: "Gem. inkomen/mnd", value: "€3.200" },
                { icon: Shield, label: "Commissie", value: "€0" },
                { icon: Star, label: "Gem. rating", value: "4.8/5" },
                { icon: Clock, label: "Eerste boeking", value: "<48u" },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="bg-white/5 border border-white/10 rounded-xl p-4">
                  <Icon className="h-5 w-5 text-[#E8630A] mb-2" />
                  <p className="font-mono font-bold text-white text-xl">{value}</p>
                  <p className="text-xs text-white/50 mt-1">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Verification process */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="section-heading mb-3">Van aanmelding tot eerste boeking</h2>
          <p className="text-[#6B7280]">Ons verificatieproces duurt gemiddeld 48–72 uur</p>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {VERIFICATION_STEPS.map(({ step, icon: Icon, title, desc }) => (
            <div key={step} className="dutch-card p-5 flex gap-4">
              <div className="h-10 w-10 rounded-full bg-[#003DA5] text-white flex items-center justify-center font-bold text-sm shrink-0">
                {step}
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Icon className="h-4 w-4 text-[#E8630A]" />
                  <h3 className="font-semibold text-[#1A1A2E] text-sm">{title}</h3>
                </div>
                <p className="text-xs text-[#6B7280] leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Kits */}
      <section id="kits" className="bg-[#F5F3EF] border-y border-[#E8E4DC] py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="section-heading mb-3">Starterskits</h2>
            <p className="text-[#6B7280]">Eenmalige aankoop. Professionele kwaliteit. Snel geleverd.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {KITS.map((kit) => (
              <div key={kit.id} className="dutch-card p-5">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-display font-semibold text-[#1A1A2E]">{kit.name}</h3>
                  <div className="text-right shrink-0 ml-2">
                    <p className="font-mono font-bold text-[#003DA5] text-lg">{formatEuro(kit.price)}</p>
                    <p className="text-xs text-[#9CA3AF]">eenmalig</p>
                  </div>
                </div>
                <p className="text-xs text-[#E8630A] font-semibold mb-3">
                  {kit.tier === "pro" ? "🏆 PRO KIT" : "✅ BASIS KIT"} • Levering in {kit.deliveryDays} dagen
                </p>
                <ul className="space-y-1.5 mb-4">
                  {kit.contents.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-[#6B7280]">
                      <CheckCircle className="h-3.5 w-3.5 text-green-600 shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href="/vakman/aanmelden">
                  <Button size="sm" className="w-full">Kit bestellen</Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="section-heading mb-8">Veelgestelde vragen</h2>
        <div className="space-y-4">
          {[
            { q: "Moet ik een KvK-nummer hebben?", a: "Ja, een geldig KvK-nummer is verplicht voor alle vakmannen op ThuisService. Dit is conform de Nederlandse wet DBA voor ZZP-ers." },
            { q: "Hoe werkt de betaling aan mij?", a: "Uw inkomsten worden 24 uur na voltooiing van de dienst uitbetaald via IBAN. Er is ook een directe uitbetaling optie beschikbaar voor €0,50 per transactie." },
            { q: "Kan ik mijn eigen tarieven bepalen?", a: "Nee, ThuisService hanteert vaste tarieven per dienst. Dit zorgt voor transparantie voor klanten en eerlijke concurrentie tussen vakmannen." },
            { q: "Wat als ik een boeking wil annuleren?", a: "U kunt boekingen annuleren tot 24 uur voor de geplande datum. Bij late annuleringen kan een boete van toepassing zijn." },
            { q: "Is er een proeftijd?", a: "Ja, uw eerste 3 klussen worden beoordeeld door ons kwaliteitsteam. Na succesvolle voltooiing bent u volledig actief op het platform." },
          ].map(({ q, a }) => (
            <div key={q} className="dutch-card p-5">
              <h3 className="font-semibold text-[#1A1A2E] mb-2">{q}</h3>
              <p className="text-sm text-[#6B7280] leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#003DA5] text-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display text-3xl font-bold mb-4">Klaar om te beginnen?</h2>
          <p className="text-white/70 mb-6">Sluit u vandaag aan en ontvang uw eerste boeking binnen 48 uur</p>
          <Link href="/vakman/aanmelden"><Button size="lg" variant="secondary">Nu aanmelden als vakman</Button></Link>
        </div>
      </section>
    </main>
  );
}

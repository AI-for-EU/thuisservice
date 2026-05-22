import Link from "next/link";
import { CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { KITS } from "@/lib/data/services";
import { formatEuro } from "@/lib/utils";

export default function GeenCommissiePage() {
  return (
    <main>
      <section className="bg-[#E8630A] text-white py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-3 py-1.5 text-sm mb-6">
            💡 Ons unieke verdienmodel
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">Wij nemen €0 commissie</h1>
          <p className="text-white/80 text-lg leading-relaxed">
            ThuisService verdient niets aan uw boeking. Wij verdienen aan het leveren van kwalitatieve vakuitrusting aan onze professionals.
          </p>
        </div>
      </section>

      {/* Comparison table */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="section-heading text-center mb-10">ThuisService vs. traditionele platforms</h2>
        <div className="dutch-card overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#F5F3EF]">
                <th className="text-left p-4 font-semibold text-[#1A1A2E]">Aspect</th>
                <th className="text-center p-4 font-semibold text-[#6B7280]">Andere platforms</th>
                <th className="text-center p-4 font-semibold text-[#003DA5]">ThuisService</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E4DC]">
              {[
                { aspect: "Platformcommissie", them: "15–30% per boeking", us: "€0", better: "us" },
                { aspect: "Verborgen kosten", them: "Vaak", us: "Nooit", better: "us" },
                { aspect: "VOG verificatie", them: "Optioneel", us: "Verplicht voor iedereen", better: "us" },
                { aspect: "KvK verificatie", them: "Soms", us: "Altijd (real-time)", better: "us" },
                { aspect: "Vakdiploma check", them: "Zelden", us: "Ja, per categorie", better: "us" },
                { aspect: "Kwaliteitsmateriaal", them: "Eigen verantwoordelijkheid", us: "Inclusief in starterskit", better: "us" },
                { aspect: "Vakman verdient", them: "70–85% van tarief", us: "100% van tarief", better: "us" },
                { aspect: "Prijs voor klant", them: "Opgehoogd (commissie door)", us: "Eerlijk markttarief", better: "us" },
                { aspect: "Escrow betaling", them: "Soms", us: "Altijd (24u)", better: "us" },
                { aspect: "iDEAL ondersteuning", them: "Niet altijd", us: "Primaire betaalmethode", better: "us" },
              ].map(({ aspect, them, us, better }) => (
                <tr key={aspect} className="hover:bg-[#F5F3EF]/50 transition-colors">
                  <td className="p-4 font-medium text-[#1A1A2E]">{aspect}</td>
                  <td className="p-4 text-center">
                    <div className="flex items-center justify-center gap-1">
                      <XCircle className="h-4 w-4 text-red-500 shrink-0" />
                      <span className="text-red-600 text-xs">{them}</span>
                    </div>
                  </td>
                  <td className="p-4 text-center">
                    <div className="flex items-center justify-center gap-1">
                      <CheckCircle className="h-4 w-4 text-green-600 shrink-0" />
                      <span className="text-green-700 font-semibold text-xs">{us}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* How we earn */}
      <section className="bg-[#F5F3EF] border-y border-[#E8E4DC] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="section-heading mb-3">Hoe verdienen wij dan?</h2>
            <p className="text-[#6B7280] text-lg max-w-2xl mx-auto">
              Wij leveren gecertificeerde vakuitrusting aan onze professionals. Elke nieuwe vakman koopt eenmalig een starterskit — wij verdienen aan de kwaliteitsmiddelen, niet aan uw boeking.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {KITS.slice(0, 3).map((kit) => (
              <div key={kit.id} className="dutch-card p-5">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-[#1A1A2E] text-sm">{kit.name}</h3>
                  <span className="font-mono font-bold text-[#003DA5]">{formatEuro(kit.price)}</span>
                </div>
                <ul className="space-y-1.5">
                  {kit.contents.slice(0, 4).map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-[#6B7280]">
                      <CheckCircle className="h-3 w-3 text-green-600 shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                  {kit.contents.length > 4 && (
                    <li className="text-xs text-[#9CA3AF]">+{kit.contents.length - 4} meer items</li>
                  )}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-12 text-center">
        <h2 className="section-heading mb-4">Iedereen wint</h2>
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {[
            { emoji: "👤", title: "Voor u als klant", points: ["Lagere prijzen", "Geen verborgen kosten", "Volledig gecertificeerde vakmannen"] },
            { emoji: "🔨", title: "Voor de vakman", points: ["100% van het tarief", "Kwalitatief materiaal", "Directe uitbetaling"] },
            { emoji: "🌱", title: "Voor de markt", points: ["Eerlijke concurrentie", "Hogere kwaliteitsstandaard", "Duurzame sector"] },
          ].map(({ emoji, title, points }) => (
            <div key={title} className="dutch-card p-6 text-left">
              <div className="text-3xl mb-3">{emoji}</div>
              <h3 className="font-semibold text-[#1A1A2E] mb-3">{title}</h3>
              <ul className="space-y-2">
                {points.map((p) => (
                  <li key={p} className="flex items-center gap-2 text-sm text-[#6B7280]">
                    <CheckCircle className="h-4 w-4 text-green-600 shrink-0" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Link href="/aanmelden"><Button size="lg">Gratis aanmelden</Button></Link>
      </section>
    </main>
  );
}

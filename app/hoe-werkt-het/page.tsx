import Link from "next/link";
import { Search, Shield, Star, Zap, CheckCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TrustBadges } from "@/components/trust-badges";

export default function HoeWerktHetPage() {
  return (
    <main>
      <section className="bg-[#003DA5] text-white py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">Hoe werkt ThuisService?</h1>
          <p className="text-white/80 text-lg">Van zoeken tot boeking — in vier eenvoudige stappen</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
        <div className="space-y-12">
          {[
            {
              step: "01",
              icon: Search,
              title: "Zoek uw dienst",
              color: "#003DA5",
              desc: "Voer uw postcode in en kies de dienst die u nodig heeft. Onze zoekfunctie begrijpt uw probleem — typ gewoon 'CV ketel lekt' en wij koppelen u aan een loodgieter.",
              details: ["Meer dan 40 diensten beschikbaar", "Postcode-gebaseerd zoeken", "AI-gedreven probleem herkenning", "Vak-AI voor zelfhulp eerst"],
            },
            {
              step: "02",
              icon: Shield,
              title: "Kies een geverifieerde vakman",
              color: "#003DA5",
              desc: "Elke vakman op ThuisService is grondig geverifieerd. U ziet hun echte ratings, certificaten, en portfolio. U kiest zelf of u een specifieke vakman wilt, of de best beschikbare.",
              details: ["KvK verificatie", "VOG achtergrondcheck", "Vakdiploma & certificaten", "Echte klantreviews"],
            },
            {
              step: "03",
              icon: Star,
              title: "De vakman komt bij u thuis",
              color: "#E8630A",
              desc: "Op de afgesproken datum en tijd staat uw gecertificeerde vakman voor de deur — met de juiste gereedschappen en materialen. U kunt hem live volgen via de app.",
              details: ["Live locatie tracking", "In-app communicatie", "ThuisService-uitgerust", "Tijdige notificaties"],
            },
            {
              step: "04",
              icon: Zap,
              title: "Betaal en beoordeel",
              color: "#2E7D32",
              desc: "Na afloop van de dienst betaalt u veilig via iDEAL. Uw geld wordt 24 uur in escrow gehouden — pas vrijgegeven als u tevreden bent. En wij nemen €0 commissie.",
              details: ["Escrow betalingssysteem", "iDEAL, creditcard, Klarna", "€0 platformcommissie", "Directe uitbetaling aan vakman"],
            },
          ].map(({ step, icon: Icon, title, color, desc, details }) => (
            <div key={step} className="flex gap-6 md:gap-10">
              <div className="flex flex-col items-center">
                <div className="h-12 w-12 rounded-full flex items-center justify-center text-white font-bold text-lg shrink-0" style={{ backgroundColor: color }}>
                  {step}
                </div>
                <div className="flex-1 w-0.5 bg-[#E8E4DC] mt-4 min-h-[40px]" />
              </div>
              <div className="flex-1 pb-8">
                <div className="flex items-center gap-3 mb-3">
                  <Icon className="h-5 w-5" style={{ color }} />
                  <h2 className="font-display text-2xl font-bold text-[#1A1A2E]">{title}</h2>
                </div>
                <p className="text-[#6B7280] leading-relaxed mb-4">{desc}</p>
                <div className="grid grid-cols-2 gap-2">
                  {details.map((d) => (
                    <div key={d} className="flex items-center gap-2 text-sm text-[#1A1A2E]">
                      <CheckCircle className="h-4 w-4 text-green-600 shrink-0" />
                      {d}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#F5F3EF] border-y border-[#E8E4DC] py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="section-heading mb-8 text-center">Waarom ThuisService?</h2>
          <TrustBadges variant="full" />
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <div className="bg-[#003DA5] text-white rounded-xl p-8">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <Phone className="h-6 w-6 text-[#E8630A]" />
                <h3 className="font-display text-xl font-bold">Liever bellen?</h3>
              </div>
              <p className="text-white/70 mb-4">
                Onze stem-assistent Fenna helpt u direct via telefoon. Zij kan ook direct een boeking voor u maken.
              </p>
              <a href="tel:+31201234567" className="font-mono text-xl font-bold text-[#E8630A]">020-123 4567</a>
              <p className="text-white/50 text-xs mt-1">Ma-Zo 07:00–22:00 CET</p>
            </div>
            <div className="flex gap-3">
              <Link href="/aanmelden"><Button size="lg" className="bg-white text-[#003DA5] hover:bg-white/90">Aanmelden</Button></Link>
              <Link href="/diensten"><Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">Diensten bekijken</Button></Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

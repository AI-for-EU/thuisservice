import Link from "next/link";
import { Search, ArrowRight, Star, Shield, Zap, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ServiceCategoryCard } from "@/components/service-card";
import { ProviderCard } from "@/components/provider-card";
import { TrustBadges } from "@/components/trust-badges";
import { SERVICE_CATEGORIES } from "@/lib/data/services";
import { MOCK_PROVIDERS } from "@/lib/data/providers";

const TESTIMONIALS = [
  { name: "Ravi K.", city: "Amsterdam", rating: 5, text: "Eindelijk een platform zonder verborgen kosten! Amara heeft mijn appartement prachtig schoongemaakt.", service: "Woningschoonmaak" },
  { name: "Lisette M.", city: "Rotterdam", rating: 5, text: "Mehmet heeft binnen een dag mijn laadpaal geinstalleerd. Vakkundig en vriendelijk.", service: "Laadpaal installatie" },
  { name: "Ahmed B.", city: "Den Haag", rating: 5, text: "Geen commissie betekent dat de vakman zijn eerlijke tarief kan vragen. Iedereen wint.", service: "CV Ketel Onderhoud" },
];

const CITIES = [
  { name: "Amsterdam", img: "🏛️" },
  { name: "Rotterdam", img: "🌉" },
  { name: "Den Haag", img: "🏛️" },
  { name: "Utrecht", img: "🏰" },
  { name: "Eindhoven", img: "💡" },
  { name: "Tilburg", img: "🏙️" },
];

export default function HomePage() {
  const featuredProviders = MOCK_PROVIDERS.filter((p) => p.badges.includes("top_provider")).slice(0, 3);
  const popularCategories = SERVICE_CATEGORIES.slice(0, 8);

  return (
    <main>
      {/* HERO */}
      <section className="relative bg-[#003DA5] text-white overflow-hidden">
        <div className="destijl-bg absolute inset-0 opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 md:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-3 py-1.5 text-sm mb-6">
              <span className="h-2 w-2 rounded-full bg-[#E8630A] animate-pulse" />
              <span>€0 platformcommissie — Nieuw in Nederland</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold leading-tight mb-6">
              Thuisservice<br />
              <span className="text-[#E8630A]">zonder commissie</span>
            </h1>
            <p className="text-white/80 text-lg md:text-xl mb-8 max-w-xl leading-relaxed">
              Gecertificeerde vakmannen voor schoonmaak, klussen, elektra en meer. Wij nemen geen commissie.
            </p>
            <div className="bg-white rounded-xl p-2 flex gap-2 max-w-xl shadow-[0_8px_32px_rgba(0,0,0,0.2)]">
              <div className="flex-1 flex items-center gap-2 px-3">
                <Search className="h-5 w-5 text-[#9CA3AF] shrink-0" />
                <input type="text" placeholder="Wat zoekt u? Bijv. schoonmaak, loodgieter..." className="flex-1 text-[#1A1A2E] text-sm outline-none placeholder:text-[#9CA3AF] bg-transparent" />
              </div>
              <input type="text" placeholder="Postcode" className="w-24 px-3 text-[#1A1A2E] text-sm outline-none placeholder:text-[#9CA3AF] bg-[#F5F3EF] rounded-lg font-mono border-none" />
              <Button className="shrink-0">Zoeken</Button>
            </div>
            <div className="flex flex-wrap gap-2 mt-4 text-sm text-white/60">
              <span>Populair:</span>
              {["Schoonmaak", "IKEA Montage", "CV Ketel", "Laadpaal", "Massage"].map((t) => (
                <button key={t} className="text-white/80 hover:text-white underline underline-offset-2 transition-colors">{t}</button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="bg-[#F5F3EF] border-b border-[#E8E4DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          <TrustBadges variant="compact" />
        </div>
      </section>

      {/* SERVICE CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="section-heading">Onze Diensten</h2>
            <p className="text-[#6B7280] mt-1">10 categorieen, meer dan 40 diensten</p>
          </div>
          <Link href="/diensten" className="hidden md:flex items-center gap-1 text-sm text-[#003DA5] font-semibold hover:underline">
            Alle diensten <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {popularCategories.map((cat) => (
            <ServiceCategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-[#003DA5] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">Hoe werkt het?</h2>
            <p className="text-white/70 text-lg">In 4 stappen naar een perfecte dienstverlening</p>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { step: "1", icon: Search, title: "Zoek een dienst", desc: "Kies uw dienst en postcode. Direct beschikbare vakmannen." },
              { step: "2", icon: Shield, title: "Kies een vakman", desc: "Bekijk ratings, certificaten en reviews." },
              { step: "3", icon: Star, title: "Dienst uitgevoerd", desc: "De vakman komt op het afgesproken moment." },
              { step: "4", icon: Zap, title: "Betaal & Beoordeel", desc: "Veilig betalen via iDEAL. 0% commissie." },
            ].map(({ step, icon: Icon, title, desc }) => (
              <div key={step} className="text-center">
                <div className="relative inline-block mb-4">
                  <div className="h-14 w-14 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mx-auto">
                    <Icon className="h-6 w-6 text-[#E8630A]" />
                  </div>
                  <span className="absolute -top-1 -right-1 h-6 w-6 rounded-full bg-[#E8630A] text-white text-xs font-bold flex items-center justify-center">{step}</span>
                </div>
                <h3 className="font-semibold text-lg mb-2">{title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TOP PROVIDERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="section-heading">Top Vakmannen</h2>
            <p className="text-[#6B7280] mt-1">Onze best beoordeelde professionals</p>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {featuredProviders.map((p) => (
            <ProviderCard key={p.id} provider={p} featured={p.rating >= 4.9} />
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-[#F5F3EF] border-y border-[#E8E4DC] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="section-heading">Wat klanten zeggen</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="dutch-card p-6">
                <div className="flex mb-2">
                  {[1,2,3,4,5].map(i => <span key={i} className="text-[#E8630A]">&#9733;</span>)}
                </div>
                <p className="text-[#1A1A2E] text-sm leading-relaxed mb-4 italic">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-sm text-[#1A1A2E]">{t.name}</p>
                    <p className="text-xs text-[#9CA3AF]">{t.city}</p>
                  </div>
                  <span className="badge-blue text-xs">{t.service}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CITIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center mb-8">
          <h2 className="section-heading">Beschikbaar in heel Nederland</h2>
        </div>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
          {CITIES.map((city) => (
            <Link key={city.name} href={"/steden/" + city.name.toLowerCase().replace(" ", "-")}
              className="dutch-card p-4 text-center hover:border-[#003DA5]/30 transition-all group"
            >
              <div className="text-3xl mb-2">{city.img}</div>
              <p className="text-sm font-semibold text-[#1A1A2E] group-hover:text-[#003DA5] transition-colors">{city.name}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* FOR PROVIDERS CTA */}
      <section className="bg-[#1A1A2E] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1">
              <div className="badge-orange mb-4 w-fit">Voor vakprofessionals</div>
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
                Verdien meer.<br /><span className="text-[#E8630A]">Betaal geen commissie.</span>
              </h2>
              <div className="grid grid-cols-3 gap-4 mb-8">
                {[
                  { icon: TrendingUp, label: "Gemiddeld", value: "3.200/mnd" },
                  { icon: Shield, label: "Commissie", value: "0" },
                  { icon: Star, label: "Nieuwe klanten", value: "Direct" },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="bg-white/5 border border-white/10 rounded-lg p-3">
                    <Icon className="h-4 w-4 text-[#E8630A] mb-1" />
                    <p className="font-mono font-bold text-white">{value}</p>
                    <p className="text-xs text-white/50">{label}</p>
                  </div>
                ))}
              </div>
              <Link href="/voor-vakmannen">
                <Button variant="secondary" size="lg">Vakman worden <ArrowRight className="h-5 w-5" /></Button>
              </Link>
            </div>
            <div className="flex-1 flex flex-col gap-3">
              {[
                { step: "1", title: "KvK & ID verificatie", desc: "Gratis en snel via onze digitale verificatie" },
                { step: "2", title: "Vaardigheidsbeoordeling", desc: "Toon uw expertise met ons online assessment" },
                { step: "3", title: "Ontvang uw kit", desc: "Professioneel materiaal aan huis geleverd" },
                { step: "4", title: "Begin met verdienen", desc: "Directe toegang tot boekingen in uw regio" },
              ].map(({ step, title, desc }) => (
                <div key={step} className="flex items-start gap-4 bg-white/5 border border-white/10 rounded-lg p-4">
                  <div className="h-8 w-8 rounded-full bg-[#E8630A] text-white text-sm font-bold flex items-center justify-center shrink-0">{step}</div>
                  <div>
                    <p className="font-semibold text-sm text-white">{title}</p>
                    <p className="text-xs text-white/50 mt-0.5">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#E8630A] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">Klaar om te boeken?</h2>
          <p className="text-white/80 mb-6">Meer dan 500 gecertificeerde vakmannen staan voor u klaar</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/aanmelden"><Button size="lg" className="bg-white text-[#E8630A] hover:bg-white/90 font-bold">Gratis aanmelden</Button></Link>
            <Link href="/diensten"><Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">Bekijk diensten</Button></Link>
          </div>
        </div>
      </section>
    </main>
  );
}

import Link from "next/link";
import { TrendingUp, Star, Clock, CheckCircle, Package, Calendar, ChevronRight, Bike } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RatingStars } from "@/components/rating-stars";
import { VerificationBadgesRow } from "@/components/verification-badge";
import { MOCK_PROVIDERS } from "@/lib/data/providers";
import { MOCK_BOOKINGS } from "@/lib/data/bookings";
import { MOCK_EARNINGS_SUMMARY } from "@/lib/data/bookings";
import { SERVICE_CATEGORIES } from "@/lib/data/services";
import { formatEuro, formatDateTime } from "@/lib/utils";

export default function ProviderDashboardPage() {
  const provider = MOCK_PROVIDERS[0]; // Amara — demo provider
  const incomingBookings = MOCK_BOOKINGS.filter((b) => b.status === "pending").slice(0, 3);

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={provider.avatar} alt={provider.name} className="h-12 w-12 rounded-full border-2 border-[#003DA5]/20" />
          <div>
            <h1 className="font-display text-xl font-bold text-[#1A1A2E]">Goedemorgen, {provider.name.split(" ")[0]}!</h1>
            <div className="flex items-center gap-2 mt-1">
              <RatingStars rating={provider.rating} count={provider.reviewCount} size="sm" />
              {provider.onBike && <span className="badge-success text-xs"><Bike className="h-3 w-3" /> Op de fiets</span>}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-green-500" />
          <span className="text-sm text-green-600 font-medium">Actief</span>
        </div>
      </div>

      {/* Badges */}
      <div className="dutch-card p-4 mb-6">
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs font-semibold text-[#6B7280]">UW VERIFICATIES</p>
          <Link href="/vakman/profiel" className="text-xs text-[#003DA5] hover:underline">Profiel bewerken</Link>
        </div>
        <VerificationBadgesRow badges={provider.badges} max={6} />
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { icon: TrendingUp, label: "Verdiensten (mnd)", value: formatEuro(MOCK_EARNINGS_SUMMARY.thisMonth), color: "#003DA5" },
          { icon: CheckCircle, label: "Klussen (totaal)", value: MOCK_EARNINGS_SUMMARY.jobsCompleted.toString(), color: "#2E7D32" },
          { icon: Star, label: "Beoordeling", value: `${provider.rating}/5`, color: "#E8630A" },
          { icon: Clock, label: "Voltooiingspercentage", value: `${provider.completionRate}%`, color: "#003DA5" },
        ].map(({ icon: Icon, label, value, color }) => (
          <div key={label} className="dutch-card p-4">
            <div className="flex items-center gap-2 mb-2">
              <Icon className="h-4 w-4" style={{ color }} />
              <p className="text-xs text-[#6B7280]">{label}</p>
            </div>
            <p className="font-mono font-bold text-xl text-[#1A1A2E]">{value}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Incoming requests */}
        <div className="dutch-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-[#1A1A2E]">Binnenkomende verzoeken</h2>
            <Link href="/vakman/verzoeken" className="text-xs text-[#003DA5] hover:underline">Alle verzoeken</Link>
          </div>
          {incomingBookings.length === 0 ? (
            <div className="text-center py-8">
              <div className="text-3xl mb-2">📭</div>
              <p className="text-sm text-[#6B7280]">Geen openstaande verzoeken</p>
            </div>
          ) : (
            <div className="space-y-3">
              {incomingBookings.map((b) => {
                const service = SERVICE_CATEGORIES.flatMap((c) => c.services).find((s) => s.id === b.serviceId);
                return (
                  <div key={b.id} className="border border-[#E8E4DC] rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-medium text-sm text-[#1A1A2E]">{service?.name}</p>
                      <span className="font-mono text-sm font-bold text-[#003DA5]">{formatEuro(b.priceTotal)}</span>
                    </div>
                    <p className="text-xs text-[#6B7280] mb-3">{formatDateTime(b.scheduledAt)} • {b.address}</p>
                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1 text-xs h-7">Accepteren</Button>
                      <Button variant="outline" size="sm" className="flex-1 text-xs h-7">Afwijzen</Button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Quick nav */}
        <div className="space-y-3">
          <h2 className="font-semibold text-[#1A1A2E] mb-1">Snelle toegang</h2>
          {[
            { href: "/vakman/agenda", icon: Calendar, label: "Agenda beheren", desc: "Beschikbaarheid instellen" },
            { href: "/vakman/verdiensten", icon: TrendingUp, label: "Verdiensten", desc: formatEuro(MOCK_EARNINGS_SUMMARY.pendingPayout) + " uitstaand" },
            { href: "/vakman/winkel", icon: Package, label: "Winkel & Kits", desc: "Materialen bijbestellen" },
            { href: "/vakman/prestaties", icon: Star, label: "Prestaties", desc: `${provider.reviewCount} reviews` },
          ].map(({ href, icon: Icon, label, desc }) => (
            <Link key={href} href={href}>
              <div className="dutch-card p-4 flex items-center gap-4 cursor-pointer group hover:border-[#003DA5]/20">
                <div className="h-9 w-9 rounded-lg bg-[#003DA5]/10 flex items-center justify-center group-hover:bg-[#003DA5]/20 transition-colors">
                  <Icon className="h-4 w-4 text-[#003DA5]" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm text-[#1A1A2E]">{label}</p>
                  <p className="text-xs text-[#6B7280]">{desc}</p>
                </div>
                <ChevronRight className="h-4 w-4 text-[#9CA3AF] group-hover:text-[#003DA5] transition-colors" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}

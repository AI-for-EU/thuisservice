import { Package, CheckCircle, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { KITS } from "@/lib/data/services";
import { formatEuro } from "@/lib/utils";

export default function WinkelPage() {
  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-[#1A1A2E]">Winkel & Kits</h1>
        <p className="text-[#6B7280] text-sm mt-1">Bestel professionele materialen en uitrusting</p>
      </div>

      {/* Active order */}
      <div className="bg-[#003DA5]/5 border border-[#003DA5]/20 rounded-lg p-4 mb-8 flex items-center gap-4">
        <Truck className="h-5 w-5 text-[#003DA5] shrink-0" />
        <div className="flex-1">
          <p className="font-semibold text-sm text-[#003DA5]">Bestelling onderweg</p>
          <p className="text-xs text-[#003DA5]/70">Schoonmaakpakket Basis • Verwacht: 25 mei 2026 • Track code: NL123456789</p>
        </div>
        <Button variant="outline" size="sm" className="shrink-0">Volgen</Button>
      </div>

      {/* Kits grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {KITS.map((kit) => (
          <div key={kit.id} className="dutch-card p-5 flex flex-col">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-display font-semibold text-[#1A1A2E] text-sm">{kit.name}</h3>
                <p className="text-xs text-[#E8630A] font-semibold mt-0.5">
                  {kit.tier === "pro" ? "🏆 PRO" : "✅ BASIS"} • {kit.deliveryDays} dagen levering
                </p>
              </div>
              <div className="text-right">
                <p className="font-mono font-bold text-[#003DA5] text-lg">{formatEuro(kit.price)}</p>
                <p className="text-xs text-[#9CA3AF]">eenmalig</p>
              </div>
            </div>

            <div className="flex items-center gap-1 mb-3">
              <Package className="h-3.5 w-3.5 text-[#6B7280]" />
              <span className="text-xs text-[#6B7280]">{kit.contents.length} items inbegrepen</span>
            </div>

            <ul className="space-y-1.5 mb-4 flex-1">
              {kit.contents.map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs text-[#6B7280]">
                  <CheckCircle className="h-3.5 w-3.5 text-green-600 shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="space-y-2">
              <Button className="w-full" size="sm">Bestellen</Button>
              <p className="text-center text-xs text-[#9CA3AF]">Gratis bezorging via PostNL</p>
            </div>
          </div>
        ))}
      </div>

      {/* Monthly replenishment */}
      <div className="mt-8 dutch-card p-6">
        <h2 className="font-semibold text-[#1A1A2E] mb-2">Maandelijkse Aanvulling</h2>
        <p className="text-sm text-[#6B7280] mb-4">
          Stel automatische herbestelling in op basis van uw klus-volume. Wij leveren precies wat u nodig heeft — geen verspilling.
        </p>
        <Button variant="outline">Aanvulling instellen</Button>
      </div>
    </main>
  );
}

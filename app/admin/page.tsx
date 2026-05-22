import { Users, ShoppingBag, AlertCircle, TrendingUp, CheckCircle, Clock, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { MOCK_PROVIDERS } from "@/lib/data/providers";
import { MOCK_EARNINGS_SUMMARY } from "@/lib/data/bookings";
import { formatEuro, formatDate } from "@/lib/utils";

export default function AdminPage() {
  const pendingProviders = MOCK_PROVIDERS.filter((p) => p.status === "pending_review");
  const activeProviders = MOCK_PROVIDERS.filter((p) => p.status === "active");

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="h-6 w-6 rounded bg-red-600 flex items-center justify-center">
              <span className="text-white text-xs font-bold">A</span>
            </div>
            <span className="text-xs font-semibold text-red-600 uppercase tracking-wide">Admin Panel</span>
          </div>
          <h1 className="font-display text-2xl font-bold text-[#1A1A2E]">ThuisService Beheer</h1>
        </div>
        <span className="badge-success">Intern gebruik</span>
      </div>

      {/* KPI stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { icon: Users, label: "Actieve vakmannen", value: activeProviders.length.toString(), color: "#003DA5" },
          { icon: Clock, label: "Wachten op review", value: "3", color: "#E8630A" },
          { icon: TrendingUp, label: "Omzet (maand)", value: formatEuro(MOCK_EARNINGS_SUMMARY.thisMonth * 12), color: "#2E7D32" },
          { icon: ShoppingBag, label: "Kit orders (maand)", value: "47", color: "#003DA5" },
        ].map(({ icon: Icon, label, value, color }) => (
          <div key={label} className="dutch-card p-4">
            <div className="flex items-center gap-2 mb-2">
              <Icon className="h-4 w-4" style={{ color }} />
              <p className="text-xs text-[#6B7280]">{label}</p>
            </div>
            <p className="font-mono font-bold text-2xl text-[#1A1A2E]">{value}</p>
          </div>
        ))}
      </div>

      <Tabs defaultValue="verification">
        <TabsList className="mb-6">
          <TabsTrigger value="verification">Verificaties (3)</TabsTrigger>
          <TabsTrigger value="providers">Vakmannen ({MOCK_PROVIDERS.length})</TabsTrigger>
          <TabsTrigger value="kits">Kit Orders</TabsTrigger>
          <TabsTrigger value="disputes">Geschillen (0)</TabsTrigger>
        </TabsList>

        <TabsContent value="verification">
          <div className="dutch-card overflow-hidden">
            <div className="p-4 border-b border-[#E8E4DC] bg-[#FFF8F3]">
              <p className="text-sm font-semibold text-[#E8630A]">3 vakmannen wachten op goedkeuring</p>
            </div>
            {[
              { name: "Bas Jansen", category: "Elektra", submitted: "2026-05-20", kvk: "99887766", docs: ["NEN 3140", "VOG", "ID"] },
              { name: "Maria Santos", category: "Schoonmaak", submitted: "2026-05-21", kvk: "11223344", docs: ["HACCP", "VOG", "ID"] },
              { name: "Karim Oussaifi", category: "Loodgieterwerk", submitted: "2026-05-22", kvk: "55667788", docs: ["UNETO-VNI", "VOG", "ID", "Verzekering"] },
            ].map((app) => (
              <div key={app.name} className="p-5 border-b border-[#E8E4DC] last:border-0">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold text-[#1A1A2E]">{app.name}</p>
                    <p className="text-xs text-[#6B7280]">{app.category} • KvK: {app.kvk} • Ingediend: {formatDate(app.submitted)}</p>
                    <div className="flex gap-1 mt-2 flex-wrap">
                      {app.docs.map((d) => (
                        <span key={d} className="badge-success">{d}</span>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-2 shrink-0 ml-4">
                    <Button size="sm" className="h-8 gap-1.5 text-xs">
                      <CheckCircle className="h-3 w-3" /> Goedkeuren
                    </Button>
                    <Button variant="outline" size="sm" className="h-8 gap-1.5 text-xs text-red-600 border-red-200 hover:bg-red-50">
                      <XCircle className="h-3 w-3" /> Afwijzen
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="providers">
          <div className="dutch-card overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#F5F3EF] border-b border-[#E8E4DC]">
                  <th className="text-left p-4 text-xs font-semibold text-[#6B7280]">VAKMAN</th>
                  <th className="text-left p-4 text-xs font-semibold text-[#6B7280]">CATEGORIE</th>
                  <th className="text-right p-4 text-xs font-semibold text-[#6B7280]">RATING</th>
                  <th className="text-right p-4 text-xs font-semibold text-[#6B7280]">STATUS</th>
                  <th className="text-right p-4 text-xs font-semibold text-[#6B7280]">ACTIES</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8E4DC]">
                {MOCK_PROVIDERS.map((p) => (
                  <tr key={p.id} className="hover:bg-[#F5F3EF]/50">
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={p.avatar} alt="" className="h-8 w-8 rounded-full border border-[#E8E4DC]" />
                        <div>
                          <p className="font-medium text-[#1A1A2E]">{p.name}</p>
                          <p className="text-xs text-[#9CA3AF]">KvK: {p.kvkNumber}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-[#6B7280]">{p.categories.join(", ")}</td>
                    <td className="p-4 text-right font-mono font-bold">{p.rating}</td>
                    <td className="p-4 text-right">
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded ${
                        p.status === "active" ? "bg-green-50 text-green-700" : "bg-yellow-50 text-yellow-700"
                      }`}>
                        {p.status === "active" ? "Actief" : "In review"}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <Button variant="ghost" size="sm" className="text-xs h-7">Bekijken</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>

        <TabsContent value="kits">
          <div className="dutch-card p-6 text-center py-12">
            <ShoppingBag className="h-8 w-8 text-[#9CA3AF] mx-auto mb-3" />
            <p className="font-semibold text-[#1A1A2E] mb-1">Kit Orders Beheer</p>
            <p className="text-sm text-[#6B7280]">Verbonden met PostNL API voor realtime tracking</p>
          </div>
        </TabsContent>

        <TabsContent value="disputes">
          <div className="dutch-card p-12 text-center">
            <AlertCircle className="h-8 w-8 text-[#9CA3AF] mx-auto mb-3" />
            <p className="font-semibold text-[#1A1A2E] mb-1">Geen openstaande geschillen</p>
            <p className="text-sm text-[#6B7280]">Geschillen worden hier beheerd</p>
          </div>
        </TabsContent>
      </Tabs>
    </main>
  );
}

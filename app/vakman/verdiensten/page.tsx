import { TrendingUp, Download, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { MOCK_EARNINGS, MOCK_EARNINGS_SUMMARY } from "@/lib/data/bookings";
import { formatEuro, formatDate } from "@/lib/utils";

export default function VerdienstenPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#1A1A2E]">Verdiensten</h1>
          <p className="text-[#6B7280] text-sm mt-1">Overzicht van uw inkomsten</p>
        </div>
        <Button variant="outline" size="sm" className="gap-1.5">
          <Download className="h-4 w-4" /> Exporteren
        </Button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Bruto (jaar)", value: formatEuro(MOCK_EARNINGS_SUMMARY.totalGross), color: "#003DA5" },
          { label: "Deze maand", value: formatEuro(MOCK_EARNINGS_SUMMARY.thisMonth), color: "#003DA5" },
          { label: "Uitstaand", value: formatEuro(MOCK_EARNINGS_SUMMARY.pendingPayout), color: "#E8630A" },
          { label: "Klussen", value: MOCK_EARNINGS_SUMMARY.jobsCompleted.toString(), color: "#2E7D32" },
        ].map(({ label, value, color }) => (
          <div key={label} className="dutch-card p-4">
            <p className="text-xs text-[#6B7280] mb-1">{label}</p>
            <p className="font-mono font-bold text-xl" style={{ color }}>{value}</p>
          </div>
        ))}
      </div>

      {/* BTW info banner */}
      <div className="bg-[#003DA5]/5 border border-[#003DA5]/20 rounded-lg p-3 mb-6 flex items-start gap-3">
        <Info className="h-4 w-4 text-[#003DA5] shrink-0 mt-0.5" />
        <p className="text-xs text-[#003DA5]">
          <strong>BTW automatisch berekend</strong> — ThuisService verwerkt uw BTW-aangifte automatisch.
          Jaarlijks overzicht beschikbaar voor uw belastingaangifte. KOR-regeling beschikbaar indien van toepassing.
        </p>
      </div>

      <Tabs defaultValue="transactions">
        <TabsList className="mb-6">
          <TabsTrigger value="transactions">Transacties</TabsTrigger>
          <TabsTrigger value="payouts">Uitbetalingen</TabsTrigger>
        </TabsList>

        <TabsContent value="transactions">
          <div className="dutch-card overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#F5F3EF] border-b border-[#E8E4DC]">
                  <th className="text-left p-4 font-semibold text-[#6B7280] text-xs">DIENST</th>
                  <th className="text-left p-4 font-semibold text-[#6B7280] text-xs hidden md:table-cell">KLANT</th>
                  <th className="text-right p-4 font-semibold text-[#6B7280] text-xs">BRUTO</th>
                  <th className="text-right p-4 font-semibold text-[#6B7280] text-xs hidden md:table-cell">BTW</th>
                  <th className="text-right p-4 font-semibold text-[#6B7280] text-xs">STATUS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8E4DC]">
                {MOCK_EARNINGS.map((e) => (
                  <tr key={e.id} className="hover:bg-[#F5F3EF]/50">
                    <td className="p-4">
                      <p className="font-medium text-[#1A1A2E]">{e.serviceName}</p>
                      <p className="text-xs text-[#9CA3AF]">Boeking #{e.bookingId}</p>
                    </td>
                    <td className="p-4 text-[#6B7280] hidden md:table-cell">{e.consumerName}</td>
                    <td className="p-4 text-right font-mono font-bold text-[#003DA5]">{formatEuro(e.amount)}</td>
                    <td className="p-4 text-right font-mono text-[#6B7280] hidden md:table-cell">{formatEuro(e.btwAmount)}</td>
                    <td className="p-4 text-right">
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded ${
                        e.status === "paid" ? "bg-green-50 text-green-700" :
                        e.status === "processing" ? "bg-[#003DA5]/10 text-[#003DA5]" :
                        "bg-yellow-50 text-yellow-700"
                      }`}>
                        {e.status === "paid" ? "Betaald" : e.status === "processing" ? "Verwerking" : "Uitstaand"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>

        <TabsContent value="payouts">
          <div className="dutch-card p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="font-semibold text-[#1A1A2E]">Uitstaand saldo</p>
                <p className="font-mono font-bold text-3xl text-[#003DA5] mt-1">{formatEuro(MOCK_EARNINGS_SUMMARY.pendingPayout)}</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">Wekelijks (standaard)</Button>
                <Button size="sm" className="gap-1.5">
                  <TrendingUp className="h-4 w-4" /> Direct uitbetalen (€0,50)
                </Button>
              </div>
            </div>
            <p className="text-xs text-[#9CA3AF]">
              Uitbetalingen worden verwerkt naar IBAN: NL91ABNA****1234 binnen 48 uur na klus-voltooiing.
            </p>
          </div>
        </TabsContent>
      </Tabs>
    </main>
  );
}

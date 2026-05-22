import Link from "next/link";
import { Calendar, ChevronRight, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { BookingStatusTracker } from "@/components/booking-status-tracker";
import { MOCK_BOOKINGS } from "@/lib/data/bookings";
import { MOCK_PROVIDERS } from "@/lib/data/providers";
import { SERVICE_CATEGORIES } from "@/lib/data/services";
import { formatEuro, formatDateTime, STATUS_META } from "@/lib/utils";

export default function BoekingenPage() {
  const active = MOCK_BOOKINGS.filter((b) => ["pending", "confirmed", "en_route", "in_progress"].includes(b.status));
  const history = MOCK_BOOKINGS.filter((b) => ["completed", "cancelled", "disputed"].includes(b.status));

  const BookingItem = ({ booking }: { booking: typeof MOCK_BOOKINGS[0] }) => {
    const provider = MOCK_PROVIDERS.find((p) => p.id === booking.providerId);
    const service = SERVICE_CATEGORIES.flatMap((c) => c.services).find((s) => s.id === booking.serviceId);
    const statusMeta = STATUS_META[booking.status];
    return (
      <Link href={`/dashboard/boekingen/${booking.id}`} className="block">
        <div className="dutch-card p-5 hover:border-[#003DA5]/20 transition-all">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              {provider && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={provider.avatar} alt="" className="h-10 w-10 rounded-full border border-[#E8E4DC]" />
              )}
              <div>
                <p className="font-semibold text-[#1A1A2E]">{service?.name}</p>
                <p className="text-xs text-[#6B7280]">{provider?.name} • {formatDateTime(booking.scheduledAt)}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className={`text-xs font-semibold px-2 py-0.5 rounded ${
                statusMeta.color === "green" ? "bg-green-50 text-green-700" :
                statusMeta.color === "blue" ? "bg-[#003DA5]/10 text-[#003DA5]" :
                statusMeta.color === "orange" ? "bg-orange-50 text-orange-700" :
                statusMeta.color === "yellow" ? "bg-yellow-50 text-yellow-700" :
                "bg-red-50 text-red-700"
              }`}>
                {statusMeta.label}
              </span>
              <ChevronRight className="h-4 w-4 text-[#9CA3AF]" />
            </div>
          </div>
          {["pending", "confirmed", "en_route", "in_progress"].includes(booking.status) && (
            <BookingStatusTracker status={booking.status} className="mb-3" />
          )}
          <div className="flex items-center justify-between text-sm">
            <span className="text-[#6B7280]">{booking.address}</span>
            <span className="font-mono font-bold text-[#003DA5]">{formatEuro(booking.priceTotal)}</span>
          </div>
          {booking.isExpress && (
            <div className="mt-2"><span className="badge-orange">⚡ Express boeking</span></div>
          )}
        </div>
      </Link>
    );
  };

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#1A1A2E]">Mijn Boekingen</h1>
          <p className="text-[#6B7280] text-sm mt-1">{MOCK_BOOKINGS.length} boekingen in totaal</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-1.5">
            <Filter className="h-4 w-4" /> Filter
          </Button>
          <Link href="/boek/schoonmaak"><Button size="sm" className="gap-1.5"><Calendar className="h-4 w-4" /> Nieuwe boeking</Button></Link>
        </div>
      </div>

      <Tabs defaultValue="active">
        <TabsList className="w-full mb-6">
          <TabsTrigger value="active" className="flex-1">Actief ({active.length})</TabsTrigger>
          <TabsTrigger value="history" className="flex-1">Geschiedenis ({history.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="active">
          {active.length === 0 ? (
            <div className="dutch-card p-12 text-center">
              <div className="text-4xl mb-3">📭</div>
              <h3 className="font-semibold text-[#1A1A2E] mb-2">Geen actieve boekingen</h3>
              <p className="text-sm text-[#6B7280] mb-4">Boek een dienst om hier te beginnen</p>
              <Link href="/diensten"><Button>Dienst boeken</Button></Link>
            </div>
          ) : (
            <div className="space-y-4">
              {active.map((b) => <BookingItem key={b.id} booking={b} />)}
            </div>
          )}
        </TabsContent>
        <TabsContent value="history">
          {history.length === 0 ? (
            <div className="dutch-card p-12 text-center">
              <div className="text-4xl mb-3">📋</div>
              <h3 className="font-semibold text-[#1A1A2E] mb-2">Geen geschiedenis</h3>
              <p className="text-sm text-[#6B7280]">Voltooide boekingen verschijnen hier</p>
            </div>
          ) : (
            <div className="space-y-4">
              {history.map((b) => <BookingItem key={b.id} booking={b} />)}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </main>
  );
}

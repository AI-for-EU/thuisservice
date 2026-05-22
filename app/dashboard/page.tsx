import Link from "next/link";
import { Calendar, Star, Heart, MessageCircle, ChevronRight, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BookingStatusTracker } from "@/components/booking-status-tracker";
import { MOCK_BOOKINGS } from "@/lib/data/bookings";
import { MOCK_PROVIDERS } from "@/lib/data/providers";
import { SERVICE_CATEGORIES } from "@/lib/data/services";
import { formatEuro, formatDateTime, SLOT_LABELS } from "@/lib/utils";

const QUICK_LINKS = [
  { href: "/dashboard/boekingen", icon: Calendar, label: "Mijn boekingen", count: 3 },
  { href: "/dashboard/favorieten", icon: Heart, label: "Favorieten", count: 5 },
  { href: "/dashboard/beoordelingen", icon: Star, label: "Te beoordelen", count: 1 },
  { href: "/dashboard/assistent", icon: MessageCircle, label: "Vak-AI", count: null },
];

export default function DashboardPage() {
  const nextBooking = MOCK_BOOKINGS.find((b) => b.status === "confirmed");
  const provider = nextBooking ? MOCK_PROVIDERS.find((p) => p.id === nextBooking.providerId) : null;
  const service = nextBooking ? SERVICE_CATEGORIES.flatMap((c) => c.services).find((s) => s.id === nextBooking.serviceId) : null;

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#1A1A2E]">Goedemorgen! 👋</h1>
          <p className="text-[#6B7280] text-sm mt-1">Welkom terug op uw ThuisService dashboard</p>
        </div>
        <Link href="/boek/schoonmaak"><Button>+ Nieuwe boeking</Button></Link>
      </div>

      {/* Quick links */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {QUICK_LINKS.map(({ href, icon: Icon, label, count }) => (
          <Link key={href} href={href}>
            <div className="dutch-card p-4 flex flex-col items-center gap-2 text-center cursor-pointer group hover:border-[#003DA5]/30">
              <div className="relative">
                <div className="h-10 w-10 rounded-full bg-[#003DA5]/10 flex items-center justify-center group-hover:bg-[#003DA5]/20 transition-colors">
                  <Icon className="h-5 w-5 text-[#003DA5]" />
                </div>
                {count !== null && count > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-[#E8630A] text-white text-[10px] font-bold flex items-center justify-center">{count}</span>
                )}
              </div>
              <p className="text-xs font-medium text-[#1A1A2E]">{label}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Next booking */}
      {nextBooking && provider && service && (
        <div className="dutch-card p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-[#1A1A2E]">Volgende boeking</h2>
            <Link href={`/dashboard/boekingen/${nextBooking.id}`} className="text-xs text-[#003DA5] hover:underline flex items-center gap-1">
              Details <ChevronRight className="h-3 w-3" />
            </Link>
          </div>

          <BookingStatusTracker status={nextBooking.status} className="mb-6" />

          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-[#F5F3EF] rounded-lg p-4">
              <div className="flex items-center gap-3 mb-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={provider.avatar} alt={provider.name} className="h-10 w-10 rounded-full border border-[#E8E4DC]" />
                <div>
                  <p className="font-semibold text-sm text-[#1A1A2E]">{provider.name}</p>
                  <p className="text-xs text-[#6B7280]">{service.name}</p>
                </div>
              </div>
              <div className="space-y-1.5 text-xs text-[#6B7280]">
                <div className="flex items-center gap-2">
                  <Calendar className="h-3.5 w-3.5 text-[#003DA5]" />
                  {formatDateTime(nextBooking.scheduledAt)}
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 text-[#003DA5]" />
                  {SLOT_LABELS[nextBooking.slot]}
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-[#003DA5]" />
                  {nextBooking.address}
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-between">
              <div>
                <p className="text-xs text-[#9CA3AF]">Totaalbedrag</p>
                <p className="font-mono font-bold text-2xl text-[#003DA5]">{formatEuro(nextBooking.priceTotal)}</p>
                <p className="text-xs text-green-600 font-semibold">€0 platformkosten</p>
              </div>
              <div className="flex gap-2 mt-4">
                <Button variant="outline" size="sm" className="flex-1">Annuleren</Button>
                <Link href={`/dashboard/boekingen/${nextBooking.id}`} className="flex-1">
                  <Button size="sm" className="w-full">Beheren</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Recent history */}
      <div className="dutch-card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-[#1A1A2E]">Recente boekingen</h2>
          <Link href="/dashboard/boekingen" className="text-xs text-[#003DA5] hover:underline">Alle boekingen</Link>
        </div>
        <div className="space-y-3">
          {MOCK_BOOKINGS.slice(0, 3).map((booking) => {
            const bProvider = MOCK_PROVIDERS.find((p) => p.id === booking.providerId);
            const bService = SERVICE_CATEGORIES.flatMap((c) => c.services).find((s) => s.id === booking.serviceId);
            return (
              <Link key={booking.id} href={`/dashboard/boekingen/${booking.id}`}>
                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-[#F5F3EF] transition-colors group">
                  <div className="flex items-center gap-3">
                    {bProvider && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={bProvider.avatar} alt="" className="h-9 w-9 rounded-full border border-[#E8E4DC]" />
                    )}
                    <div>
                      <p className="text-sm font-medium text-[#1A1A2E]">{bService?.name || "Dienst"}</p>
                      <p className="text-xs text-[#9CA3AF]">{bProvider?.name} • {formatDateTime(booking.scheduledAt)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded ${
                      booking.status === "completed" ? "bg-green-50 text-green-700" :
                      booking.status === "confirmed" ? "bg-[#003DA5]/10 text-[#003DA5]" :
                      "bg-yellow-50 text-yellow-700"
                    }`}>
                      {booking.status === "completed" ? "Voltooid" : booking.status === "confirmed" ? "Bevestigd" : "Aangevraagd"}
                    </span>
                    <span className="font-mono text-sm font-bold text-[#1A1A2E]">{formatEuro(booking.priceTotal)}</span>
                    <ChevronRight className="h-4 w-4 text-[#9CA3AF] group-hover:text-[#003DA5] transition-colors" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}

import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, MapPin, MessageCircle, Phone, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BookingStatusTracker } from "@/components/booking-status-tracker";
import { RatingStars } from "@/components/rating-stars";
import { MOCK_BOOKINGS } from "@/lib/data/bookings";
import { MOCK_PROVIDERS } from "@/lib/data/providers";
import { SERVICE_CATEGORIES } from "@/lib/data/services";
import { formatEuro, formatDateTime, SLOT_LABELS } from "@/lib/utils";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return MOCK_BOOKINGS.map((b) => ({ id: b.id }));
}

export default async function BookingDetailPage({ params }: Props) {
  const { id } = await params;
  const booking = MOCK_BOOKINGS.find((b) => b.id === id);
  if (!booking) notFound();

  const provider = MOCK_PROVIDERS.find((p) => p.id === booking.providerId);
  const service = SERVICE_CATEGORIES.flatMap((c) => c.services).find((s) => s.id === booking.serviceId);

  return (
    <main className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/dashboard/boekingen">
          <Button variant="ghost" size="icon" className="h-8 w-8"><ArrowLeft className="h-4 w-4" /></Button>
        </Link>
        <div>
          <h1 className="font-display font-bold text-xl text-[#1A1A2E]">Boeking #{booking.id}</h1>
          <p className="text-xs text-[#6B7280]">{service?.name}</p>
        </div>
      </div>

      {/* Status tracker */}
      <div className="dutch-card p-6 mb-4">
        <h2 className="font-semibold text-[#1A1A2E] mb-4">Status</h2>
        <BookingStatusTracker status={booking.status} />
      </div>

      {/* Provider info */}
      {provider && (
        <div className="dutch-card p-5 mb-4">
          <div className="flex items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={provider.avatar} alt={provider.name} className="h-14 w-14 rounded-full border-2 border-[#E8E4DC]" />
            <div className="flex-1">
              <p className="font-semibold text-[#1A1A2E]">{provider.name}</p>
              <RatingStars rating={provider.rating} count={provider.reviewCount} size="sm" />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="icon" className="h-9 w-9"><MessageCircle className="h-4 w-4" /></Button>
              <Button variant="outline" size="icon" className="h-9 w-9"><Phone className="h-4 w-4" /></Button>
            </div>
          </div>
        </div>
      )}

      {/* Booking details */}
      <div className="dutch-card p-5 mb-4">
        <h2 className="font-semibold text-[#1A1A2E] mb-4">Details</h2>
        <div className="space-y-3 text-sm">
          <div className="flex items-start gap-3">
            <Calendar className="h-4 w-4 text-[#003DA5] shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-[#1A1A2E]">{formatDateTime(booking.scheduledAt)}</p>
              <p className="text-xs text-[#6B7280]">{SLOT_LABELS[booking.slot]}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin className="h-4 w-4 text-[#003DA5] shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-[#1A1A2E]">{booking.address}</p>
              <p className="text-xs text-[#6B7280]">{booking.postcode}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="h-4 w-4 text-[#003DA5] shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-[#1A1A2E]">{service?.durationMin} minuten verwacht</p>
              {booking.isExpress && <p className="text-xs text-[#E8630A] font-semibold">⚡ Express boeking</p>}
            </div>
          </div>
        </div>
        {booking.description && (
          <div className="border-t border-[#E8E4DC] mt-4 pt-4">
            <p className="text-xs font-semibold text-[#6B7280] mb-1">OMSCHRIJVING</p>
            <p className="text-sm text-[#1A1A2E]">{booking.description}</p>
          </div>
        )}
      </div>

      {/* Price breakdown */}
      <div className="dutch-card p-5 mb-4">
        <h2 className="font-semibold text-[#1A1A2E] mb-4">Prijsoverzicht</h2>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-[#6B7280]">Dienst ({service?.name})</span>
            <span className="font-mono font-medium">{formatEuro(booking.priceBreakdown.serviceBase)}</span>
          </div>
          {booking.priceBreakdown.expressCharge && (
            <div className="flex justify-between">
              <span className="text-[#6B7280]">⚡ Express toeslag</span>
              <span className="font-mono font-medium text-[#E8630A]">+{formatEuro(booking.priceBreakdown.expressCharge)}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="text-green-600 font-semibold">Platformkosten</span>
            <span className="font-mono font-medium text-green-600">€0,00</span>
          </div>
          <div className="border-t border-[#E8E4DC] pt-2 flex justify-between font-bold">
            <span className="text-[#1A1A2E]">Totaal (incl. BTW)</span>
            <span className="font-mono text-[#003DA5] text-lg">{formatEuro(booking.priceTotal)}</span>
          </div>
          <p className="text-xs text-[#9CA3AF]">Waarvan {formatEuro(booking.priceBreakdown.btw)} BTW (21%)</p>
        </div>
      </div>

      {/* Review section for completed */}
      {booking.status === "completed" && !booking.consumerRating && (
        <div className="dutch-card p-5 mb-4 border-[#E8630A]/30">
          <div className="flex items-center gap-2 mb-3">
            <Star className="h-5 w-5 text-[#E8630A]" />
            <h2 className="font-semibold text-[#1A1A2E]">Beoordeel deze dienst</h2>
          </div>
          <p className="text-xs text-[#6B7280] mb-3">Uw beoordeling helpt andere klanten.</p>
          <div className="flex gap-2 mb-3">
            {[1,2,3,4,5].map(i => (
              <button key={i} className="text-2xl text-[#D1D5DB] hover:text-[#E8630A] transition-colors">★</button>
            ))}
          </div>
          <textarea className="w-full input-field resize-none" rows={3} placeholder="Vertel iets over uw ervaring..." />
          <Button className="mt-3 w-full">Beoordeling versturen</Button>
        </div>
      )}

      {/* Actions */}
      {["pending", "confirmed"].includes(booking.status) && (
        <div className="flex gap-3">
          <Button variant="outline" className="flex-1 text-red-600 border-red-200 hover:bg-red-50">Annuleren</Button>
          <Button variant="outline" className="flex-1">Herplannen</Button>
        </div>
      )}
    </main>
  );
}

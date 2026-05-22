import Link from "next/link";
import { Clock, MapPin, Bike } from "lucide-react";
import { RatingStars } from "@/components/rating-stars";
import { VerificationBadgesRow } from "@/components/verification-badge";
import { Button } from "@/components/ui/button";
import { formatEuro } from "@/lib/utils";
import type { Provider, Service } from "@/types";

interface ProviderCardProps {
  provider: Provider;
  service?: Service;
  featured?: boolean;
}

export function ProviderCard({ provider, service, featured }: ProviderCardProps) {
  return (
    <div className={`dutch-card p-5 flex flex-col gap-4 ${featured ? "ring-2 ring-[#003DA5]/30" : ""}`}>
      {featured && (
        <div className="inline-flex items-center gap-1 text-xs font-semibold text-[#E8630A] -mb-1">
          ⭐ Aanbevolen
        </div>
      )}

      <div className="flex items-start gap-4">
        <div className="relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={provider.avatar || `https://api.dicebear.com/7.x/personas/svg?seed=${provider.name}`}
            alt={provider.name}
            className="h-14 w-14 rounded-full object-cover border-2 border-[#E8E4DC]"
          />
          {provider.ecoFriendly && (
            <span className="absolute -bottom-1 -right-1 bg-green-100 text-green-700 text-[10px] rounded-full px-1 border border-green-200">🌱</span>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-[#1A1A2E] truncate">{provider.name}</h3>
            {provider.onBike && (
              <span title="Komt op de fiets" className="text-[#003DA5]">
                <Bike className="h-3.5 w-3.5" />
              </span>
            )}
          </div>
          <RatingStars rating={provider.rating} count={provider.reviewCount} size="sm" />
          <div className="flex items-center gap-3 mt-1 text-xs text-[#6B7280]">
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              Reageert binnen {provider.responseTimeHours < 1 ? `${provider.responseTimeHours * 60} min` : `${provider.responseTimeHours}u`}
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              {provider.coverageRadiusKm}km radius
            </span>
          </div>
        </div>

        {service && (
          <div className="text-right shrink-0">
            <p className="text-xs text-[#9CA3AF]">vanaf</p>
            <p className="font-mono font-bold text-[#003DA5] text-lg">{formatEuro(service.priceFrom)}</p>
            <p className="text-xs text-[#9CA3AF]">{service.unit}</p>
          </div>
        )}
      </div>

      <VerificationBadgesRow badges={provider.badges} max={3} size="sm" />

      <p className="text-sm text-[#6B7280] line-clamp-2">{provider.bio}</p>

      <div className="flex gap-2 pt-1">
        <Link href={`/vakman/${provider.id}`} className="flex-1">
          <Button variant="outline" size="sm" className="w-full">Bekijk profiel</Button>
        </Link>
        <Link href={`/boek/${provider.categories[0]}?provider=${provider.id}`} className="flex-1">
          <Button size="sm" className="w-full">Nu boeken</Button>
        </Link>
      </div>
    </div>
  );
}

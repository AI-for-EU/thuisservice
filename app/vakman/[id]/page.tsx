import { notFound } from "next/navigation";
import Link from "next/link";
import { MapPin, Clock, Star, Bike, ArrowLeft, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RatingStars } from "@/components/rating-stars";
import { VerificationBadgeChip, VerificationBadgesRow } from "@/components/verification-badge";
import { MOCK_PROVIDERS } from "@/lib/data/providers";
import { SERVICE_CATEGORIES } from "@/lib/data/services";
import { CATEGORY_ICONS } from "@/lib/utils";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return MOCK_PROVIDERS.map((p) => ({ id: p.id }));
}

export default async function ProviderProfilePage({ params }: Props) {
  const { id } = await params;
  const provider = MOCK_PROVIDERS.find((p) => p.id === id);
  if (!provider) notFound();

  const categories = SERVICE_CATEGORIES.filter((c) => provider.categories.includes(c.id as never));

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-6">
        <Link href="/" className="hover:text-[#003DA5]">Home</Link>
        <span>/</span>
        <Link href="/diensten" className="hover:text-[#003DA5]">Vakmannen</Link>
        <span>/</span>
        <span className="text-[#1A1A2E] font-medium">{provider.name}</span>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left: Profile card */}
        <div className="lg:col-span-1 space-y-4">
          <div className="dutch-card p-6">
            <div className="flex flex-col items-center text-center mb-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={provider.avatar || `https://api.dicebear.com/7.x/personas/svg?seed=${provider.name}`}
                alt={provider.name}
                className="h-24 w-24 rounded-full border-4 border-[#003DA5]/10 object-cover mb-3"
              />
              <h1 className="font-display font-bold text-xl text-[#1A1A2E]">{provider.name}</h1>
              <RatingStars rating={provider.rating} count={provider.reviewCount} className="mt-1" />
              <div className="flex gap-2 mt-2 flex-wrap justify-center">
                {provider.onBike && (
                  <span className="badge-success"><Bike className="h-3 w-3" /> Op de fiets</span>
                )}
                {provider.ecoFriendly && (
                  <span className="badge-success">🌱 Eco-Friendly</span>
                )}
              </div>
            </div>

            <div className="space-y-2 text-sm text-[#6B7280] border-t border-[#E8E4DC] pt-4">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-[#003DA5]" />
                <span>
                  Reageert binnen{" "}
                  {provider.responseTimeHours < 1
                    ? `${provider.responseTimeHours * 60} min`
                    : `${provider.responseTimeHours} uur`}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-[#003DA5]" />
                <span>{provider.coverageRadiusKm}km werkradius</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 shrink-0 text-green-600" />
                <span>{provider.completionRate}% voltooiingspercentage</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 shrink-0 text-[#E8630A]" />
                <span>{provider.reviewCount} beoordelingen</span>
              </div>
            </div>

            <div className="border-t border-[#E8E4DC] pt-4 mt-4">
              <p className="text-xs font-semibold text-[#6B7280] mb-2">KvK NUMMER</p>
              <p className="font-mono text-sm text-[#1A1A2E]">{provider.kvkNumber}</p>
            </div>
          </div>

          {/* Book CTA */}
          {categories[0] && (
            <Link href={`/boek/${categories[0].id}?provider=${provider.id}`} className="block">
              <Button size="lg" className="w-full">Nu Boeken</Button>
            </Link>
          )}

          {/* Categories */}
          <div className="dutch-card p-4">
            <h3 className="font-semibold text-sm text-[#1A1A2E] mb-3">Diensten aangeboden</h3>
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <Link key={c.id} href={`/diensten/${c.id}`}>
                  <span className="badge-blue cursor-pointer hover:bg-[#003DA5]/20 transition-colors">
                    {CATEGORY_ICONS[c.id as never]} {c.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Badges */}
          <div className="dutch-card p-6">
            <h2 className="font-semibold text-[#1A1A2E] mb-4">Verificaties & Certificaten</h2>
            <div className="flex flex-wrap gap-2 mb-4">
              {provider.badges.map((b) => (
                <VerificationBadgeChip key={b} badge={b} />
              ))}
            </div>
            {provider.certifications.length > 0 && (
              <div className="border-t border-[#E8E4DC] pt-4 mt-4">
                <h3 className="text-xs font-semibold text-[#6B7280] mb-3">CERTIFICATEN</h3>
                <div className="space-y-2">
                  {provider.certifications.map((cert) => (
                    <div key={cert.name} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600 shrink-0" />
                        <span className="text-[#1A1A2E]">{cert.name}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-[#6B7280]">{cert.issuer}</span>
                        {cert.expiresAt && (
                          <p className="text-[10px] text-[#9CA3AF]">Geldig t/m {cert.expiresAt.slice(0, 7)}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Bio */}
          <div className="dutch-card p-6">
            <h2 className="font-semibold text-[#1A1A2E] mb-3">Over {provider.name}</h2>
            <p className="text-[#6B7280] text-sm leading-relaxed">{provider.bio}</p>
          </div>

          {/* Reviews (mock) */}
          <div className="dutch-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-[#1A1A2E]">Beoordelingen</h2>
              <RatingStars rating={provider.rating} count={provider.reviewCount} />
            </div>
            <div className="space-y-4">
              {[
                { name: "Ravi K.", score: 5, comment: "Uitstekend werk! Precies op tijd en heel netjes.", date: "2 dagen geleden" },
                { name: "Lisa M.", score: 5, comment: "Zeer professioneel en vriendelijk. Zeker aanbevelen.", date: "1 week geleden" },
                { name: "Jan P.", score: 4, comment: "Goed werk, maar 10 minuten te laat. Verder prima.", date: "2 weken geleden" },
              ].map((r) => (
                <div key={r.name} className="border-b border-[#E8E4DC] pb-4 last:border-0">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 rounded-full bg-[#003DA5]/10 flex items-center justify-center text-xs font-bold text-[#003DA5]">
                        {r.name[0]}
                      </div>
                      <span className="font-medium text-sm text-[#1A1A2E]">{r.name}</span>
                    </div>
                    <span className="text-xs text-[#9CA3AF]">{r.date}</span>
                  </div>
                  <div className="flex">
                    {[1,2,3,4,5].map(i => (
                      <span key={i} className={i <= r.score ? "text-[#E8630A] text-sm" : "text-[#D1D5DB] text-sm"}>★</span>
                    ))}
                  </div>
                  <p className="text-sm text-[#6B7280] mt-1">{r.comment}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

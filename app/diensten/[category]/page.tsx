import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProviderCard } from "@/components/provider-card";
import { ServiceRowItem } from "@/components/service-card";
import { TrustBadges } from "@/components/trust-badges";
import { SERVICE_CATEGORIES } from "@/lib/data/services";
import { MOCK_PROVIDERS } from "@/lib/data/providers";

interface Props {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  return SERVICE_CATEGORIES.map((c) => ({ category: c.id }));
}

export default async function CategoryPage({ params }: Props) {
  const { category: categorySlug } = await params;
  const category = SERVICE_CATEGORIES.find((c) => c.id === categorySlug);
  if (!category) notFound();

  const providers = MOCK_PROVIDERS.filter((p) =>
    p.categories.includes(categorySlug as never)
  );

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-6">
        <Link href="/" className="hover:text-[#003DA5]">Home</Link>
        <span>/</span>
        <Link href="/diensten" className="hover:text-[#003DA5]">Diensten</Link>
        <span>/</span>
        <span className="text-[#1A1A2E] font-medium">{category.name}</span>
      </div>

      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="text-4xl">{category.icon}</span>
            <h1 className="section-heading">{category.name}</h1>
          </div>
          <p className="text-[#6B7280] text-lg">{category.description}</p>
        </div>
        <Link href="/diensten">
          <Button variant="ghost" size="sm" className="gap-1.5">
            <ArrowLeft className="h-4 w-4" /> Alle diensten
          </Button>
        </Link>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left: Services list */}
        <div className="lg:col-span-1">
          <div className="dutch-card p-1">
            <div className="px-4 py-3 border-b border-[#E8E4DC]">
              <h2 className="font-semibold text-[#1A1A2E]">Diensten in {category.name}</h2>
            </div>
            <div className="divide-y divide-[#E8E4DC]">
              {category.services.map((service) => (
                <ServiceRowItem
                  key={service.id}
                  icon={service.icon}
                  name={service.name}
                  priceFrom={service.priceFrom}
                  unit={service.unit}
                  slug={service.slug}
                  categoryId={category.id}
                  popular={service.popular}
                />
              ))}
            </div>
          </div>

          {/* Trust badges */}
          <div className="mt-6">
            <TrustBadges variant="full" />
          </div>
        </div>

        {/* Right: Providers */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-[#1A1A2E]">
              {providers.length} vakmannen beschikbaar
            </h2>
            <Button variant="outline" size="sm" className="gap-1.5">
              <Filter className="h-4 w-4" /> Filteren
            </Button>
          </div>

          {providers.length === 0 ? (
            <div className="dutch-card p-12 text-center">
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="font-semibold text-[#1A1A2E] mb-2">Geen vakmannen gevonden</h3>
              <p className="text-[#6B7280] text-sm">
                Er zijn momenteel geen vakmannen beschikbaar voor {category.name}.
                Probeer een andere postcode of een andere dienst.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {providers.map((provider, idx) => (
                <ProviderCard
                  key={provider.id}
                  provider={provider}
                  service={category.services[0]}
                  featured={idx === 0}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

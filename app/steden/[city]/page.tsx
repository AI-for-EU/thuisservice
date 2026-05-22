import { notFound } from "next/navigation";
import { ServiceCategoryCard } from "@/components/service-card";
import { ProviderCard } from "@/components/provider-card";
import { SERVICE_CATEGORIES } from "@/lib/data/services";
import { MOCK_PROVIDERS } from "@/lib/data/providers";
import { CITY_LABELS } from "@/lib/utils";

interface Props { params: Promise<{ city: string }> }

export async function generateStaticParams() {
  return Object.keys(CITY_LABELS).map(city => ({ city }));
}

export default async function CityPage({ params }: Props) {
  const { city } = await params;
  const cityName = CITY_LABELS[city];
  if (!cityName) notFound();
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="mb-10">
        <h1 className="section-heading mb-2">ThuisService in {cityName}</h1>
        <p className="text-[#6B7280]">Gecertificeerde vakmannen in {cityName} en omgeving</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-12">
        {SERVICE_CATEGORIES.slice(0, 5).map(cat => <ServiceCategoryCard key={cat.id} category={cat} />)}
      </div>
      <h2 className="font-display font-bold text-xl text-[#1A1A2E] mb-4">Vakmannen in {cityName}</h2>
      <div className="grid md:grid-cols-3 gap-4">
        {MOCK_PROVIDERS.slice(0, 3).map(p => <ProviderCard key={p.id} provider={p} />)}
      </div>
    </main>
  );
}

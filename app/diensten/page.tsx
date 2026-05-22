import { ServiceCategoryCard } from "@/components/service-card";
import { SERVICE_CATEGORIES } from "@/lib/data/services";

export default function DienstenPage() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="mb-10">
        <h1 className="section-heading mb-2">Alle Diensten</h1>
        <p className="text-[#6B7280] text-lg">
          {SERVICE_CATEGORIES.length} categorieen, meer dan 40 diensten — allemaal zonder platformcommissie
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {SERVICE_CATEGORIES.map((cat) => (
          <ServiceCategoryCard key={cat.id} category={cat} />
        ))}
      </div>

      <div className="mt-12 bg-[#003DA5] text-white rounded-xl p-8 text-center">
        <h2 className="font-display text-2xl font-bold mb-2">Staat uw dienst er niet bij?</h2>
        <p className="text-white/70 mb-4">Vraag het ons — wij breiden onze diensten continu uit.</p>
        <a href="mailto:info@thuisservice.nl" className="btn-secondary inline-flex">Contact opnemen</a>
      </div>
    </main>
  );
}

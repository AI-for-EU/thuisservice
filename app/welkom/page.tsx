import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SERVICE_CATEGORIES } from "@/lib/data/services";
export default function WelkomPage() {
  return (
    <main className="max-w-2xl mx-auto px-4 sm:px-6 py-16 text-center">
      <div className="text-6xl mb-4">🌷</div>
      <h1 className="section-heading mb-3">Welkom bij ThuisService!</h1>
      <p className="text-[#6B7280] text-lg mb-8">Wat wilt u vandaag regelen?</p>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-8">
        {SERVICE_CATEGORIES.slice(0, 6).map(cat => (
          <Link key={cat.id} href={"/boek/" + cat.id}>
            <div className="dutch-card p-4 text-center cursor-pointer hover:border-[#003DA5]/30">
              <div className="text-3xl mb-2">{cat.icon}</div>
              <p className="text-sm font-medium text-[#1A1A2E]">{cat.name}</p>
            </div>
          </Link>
        ))}
      </div>
      <Link href="/dashboard"><Button size="lg">Naar mijn dashboard</Button></Link>
    </main>
  );
}

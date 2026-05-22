import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatEuro } from "@/lib/utils";
import type { ServiceCategoryMeta } from "@/types";

interface ServiceCategoryCardProps {
  category: ServiceCategoryMeta;
}

export function ServiceCategoryCard({ category }: ServiceCategoryCardProps) {
  const minPrice = Math.min(...category.services.map((s) => s.priceFrom));

  return (
    <Link href={`/diensten/${category.id}`} className="group block">
      <div
        className="dutch-card p-5 h-full flex flex-col gap-3 cursor-pointer"
        style={{ borderTop: `3px solid ${category.color}` }}
      >
        <div className="flex items-center justify-between">
          <span className="text-3xl">{category.icon}</span>
          <ArrowRight className="h-4 w-4 text-[#9CA3AF] group-hover:text-[#003DA5] group-hover:translate-x-1 transition-all" />
        </div>
        <div>
          <h3 className="font-semibold text-[#1A1A2E] text-base">{category.name}</h3>
          <p className="text-xs text-[#6B7280] mt-0.5 line-clamp-2">{category.description}</p>
        </div>
        <div className="mt-auto pt-2 border-t border-[#E8E4DC]">
          <p className="text-xs text-[#9CA3AF]">
            Vanaf <span className="font-mono font-bold text-[#1A1A2E]">{formatEuro(minPrice)}</span>
          </p>
          <p className="text-xs text-[#9CA3AF]">{category.services.length} diensten</p>
        </div>
      </div>
    </Link>
  );
}

interface ServiceRowItemProps {
  icon: string;
  name: string;
  nameEn?: string;
  priceFrom: number;
  unit: string;
  slug: string;
  categoryId: string;
  popular?: boolean;
}

export function ServiceRowItem({ icon, name, priceFrom, unit, slug, categoryId, popular }: ServiceRowItemProps) {
  return (
    <Link
      href={`/diensten/${categoryId}/${slug}`}
      className="flex items-center justify-between p-3 rounded-lg hover:bg-[#003DA5]/5 transition-colors group"
    >
      <div className="flex items-center gap-3">
        <span className="text-xl">{icon}</span>
        <div>
          <p className="text-sm font-medium text-[#1A1A2E]">{name}</p>
          {popular && <span className="text-[10px] text-[#E8630A] font-semibold">Populair</span>}
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="font-mono text-sm font-bold text-[#003DA5]">{formatEuro(priceFrom)}</p>
          <p className="text-[10px] text-[#9CA3AF]">{unit}</p>
        </div>
        <ArrowRight className="h-4 w-4 text-[#9CA3AF] group-hover:text-[#003DA5] group-hover:translate-x-0.5 transition-all" />
      </div>
    </Link>
  );
}

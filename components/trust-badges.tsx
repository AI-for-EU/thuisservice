import { Shield, CheckCircle, Award, Zap } from "lucide-react";

const TRUST_ITEMS = [
  { icon: Shield, label: "Geen commissie", sub: "€0 platformkosten", color: "#003DA5" },
  { icon: CheckCircle, label: "VOG Geverifieerd", sub: "Alle vakmannen gecheckt", color: "#2E7D32" },
  { icon: Award, label: "Keurmerk ThuisService", sub: "Gecertificeerde kwaliteit", color: "#E8630A" },
  { icon: Zap, label: "iDEAL Betalen", sub: "Veilig & vertrouwd", color: "#003DA5" },
];

interface TrustBadgesProps {
  variant?: "full" | "compact";
}

export function TrustBadges({ variant = "full" }: TrustBadgesProps) {
  if (variant === "compact") {
    return (
      <div className="flex flex-wrap items-center gap-4">
        {TRUST_ITEMS.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-1.5 text-sm text-[#6B7280]">
            <Icon className="h-4 w-4 text-[#003DA5]" />
            <span>{label}</span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {TRUST_ITEMS.map(({ icon: Icon, label, sub, color }) => (
        <div key={label} className="bg-white border border-[#E8E4DC] rounded-lg p-4 flex flex-col items-center text-center gap-2">
          <div className="h-10 w-10 rounded-full flex items-center justify-center" style={{ backgroundColor: color + "18" }}>
            <Icon className="h-5 w-5" style={{ color }} />
          </div>
          <div>
            <p className="font-semibold text-[#1A1A2E] text-sm">{label}</p>
            <p className="text-xs text-[#6B7280] mt-0.5">{sub}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

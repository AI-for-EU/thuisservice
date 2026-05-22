import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

const FOOTER_LINKS = {
  Diensten: [
    { href: "/diensten/schoonmaak", label: "Schoonmaak" },
    { href: "/diensten/klussen", label: "Klussen & Reparaties" },
    { href: "/diensten/elektra", label: "Elektra" },
    { href: "/diensten/loodgieterwerk", label: "Loodgieterwerk" },
    { href: "/diensten/beauty", label: "Beauty & Wellness" },
    { href: "/diensten/tuin", label: "Tuin" },
  ],
  Platform: [
    { href: "/hoe-werkt-het", label: "Hoe werkt het?" },
    { href: "/geen-commissie", label: "Geen commissie" },
    { href: "/voor-vakmannen", label: "Vakman worden" },
    { href: "/blog", label: "Blog & Tips" },
    { href: "/over-ons", label: "Over ThuisService" },
  ],
  Steden: [
    { href: "/steden/amsterdam", label: "Amsterdam" },
    { href: "/steden/rotterdam", label: "Rotterdam" },
    { href: "/steden/den-haag", label: "Den Haag" },
    { href: "/steden/utrecht", label: "Utrecht" },
    { href: "/steden/eindhoven", label: "Eindhoven" },
  ],
  Support: [
    { href: "/contact", label: "Contact" },
    { href: "/faq", label: "Veelgestelde vragen" },
    { href: "/privacy", label: "Privacybeleid (AVG)" },
    { href: "/voorwaarden", label: "Algemene voorwaarden" },
    { href: "/klachten", label: "Klachtenregeling" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-[#1A1A2E] text-white mt-auto">
      {/* USP bar */}
      <div className="border-b border-white/10 bg-[#003DA5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium">
            <span className="flex items-center gap-2">✓ Geen platformcommissie</span>
            <span className="text-white/40 hidden sm:block">|</span>
            <span className="flex items-center gap-2">✓ Gecertificeerde vakmannen</span>
            <span className="text-white/40 hidden sm:block">|</span>
            <span className="flex items-center gap-2">✓ VOG geverifieerd</span>
            <span className="text-white/40 hidden sm:block">|</span>
            <span className="flex items-center gap-2">✓ iDEAL betalen</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 rounded-md bg-[#003DA5] flex items-center justify-center">
                <span className="text-white font-bold text-sm font-display">T</span>
              </div>
              <div>
                <span className="font-display font-bold text-white text-lg">Thuis</span>
                <span className="font-display font-bold text-[#E8630A] text-lg">Service</span>
              </div>
            </div>
            <p className="text-white/60 text-xs leading-relaxed mb-4">
              Het enige Nederlandse platform zonder commissie. Wij verdienen aan kwaliteitsmiddelen, niet aan uw boeking.
            </p>
            <div className="space-y-2 text-xs text-white/60">
              <a href="tel:+31201234567" className="flex items-center gap-2 hover:text-white transition-colors">
                <Phone className="h-3.5 w-3.5" /> 020-123 4567
              </a>
              <a href="mailto:info@thuisservice.nl" className="flex items-center gap-2 hover:text-white transition-colors">
                <Mail className="h-3.5 w-3.5" /> info@thuisservice.nl
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                <span>Herengracht 182, 1016 BR Amsterdam</span>
              </div>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="font-semibold text-sm mb-3">{heading}</h4>
              <ul className="space-y-2">
                {links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-xs text-white/60 hover:text-white transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <p>© 2026 ThuisService B.V. — KvK: 87654321 — BTW: NL864321876B01</p>
          <div className="flex items-center gap-4">
            <span>🇳🇱 Volledig Nederlands</span>
            <span>🌱 Eco-Friendly Kits</span>
            <span>🔒 AVG Compliant</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

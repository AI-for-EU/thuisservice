"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu, X, ChevronDown, Globe, Phone, User, LayoutDashboard
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const LANGUAGES = [
  { code: "nl", label: "🇳🇱 Nederlands" },
  { code: "en", label: "🇬🇧 English" },
  { code: "pl", label: "🇵🇱 Polski" },
  { code: "de", label: "🇩🇪 Deutsch" },
  { code: "ar", label: "🇸🇦 العربية" },
  { code: "tr", label: "🇹🇷 Türkçe" },
];

const NAV_LINKS = [
  { href: "/diensten/schoonmaak", label: "Schoonmaak" },
  { href: "/diensten/klussen", label: "Klussen" },
  { href: "/diensten/elektra", label: "Elektra" },
  { href: "/diensten/loodgieterwerk", label: "Loodgieterwerk" },
  { href: "/diensten/beauty", label: "Beauty" },
];

export function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#E8E4DC] shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Top bar */}
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="h-8 w-8 rounded-md bg-[#003DA5] flex items-center justify-center">
              <span className="text-white font-bold text-sm font-display">T</span>
            </div>
            <div>
              <span className="font-display font-bold text-[#003DA5] text-lg">Thuis</span>
              <span className="font-display font-bold text-[#E8630A] text-lg">Service</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            <div className="relative">
              <button
                onClick={() => setServicesOpen(!servicesOpen)}
                className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-[#1A1A2E] hover:text-[#003DA5] hover:bg-[#003DA5]/5 rounded-md transition-colors"
              >
                Diensten <ChevronDown className={cn("h-4 w-4 transition-transform", servicesOpen && "rotate-180")} />
              </button>
              {servicesOpen && (
                <div className="absolute top-full left-0 mt-1 w-52 bg-white border border-[#E8E4DC] rounded-lg shadow-[0_4px_12px_rgba(0,0,0,0.10)] py-1 z-50">
                  {NAV_LINKS.map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      onClick={() => setServicesOpen(false)}
                      className="block px-4 py-2 text-sm text-[#1A1A2E] hover:bg-[#003DA5]/5 hover:text-[#003DA5] transition-colors"
                    >
                      {l.label}
                    </Link>
                  ))}
                  <div className="border-t border-[#E8E4DC] mt-1 pt-1">
                    <Link href="/diensten" onClick={() => setServicesOpen(false)} className="block px-4 py-2 text-sm text-[#003DA5] font-semibold hover:bg-[#003DA5]/5">
                      Alle diensten →
                    </Link>
                  </div>
                </div>
              )}
            </div>
            <Link href="/geen-commissie" className={cn("px-3 py-2 text-sm font-medium rounded-md transition-colors", pathname === "/geen-commissie" ? "text-[#003DA5] bg-[#003DA5]/8" : "text-[#1A1A2E] hover:text-[#003DA5] hover:bg-[#003DA5]/5")}>
              Geen commissie
            </Link>
            <Link href="/voor-vakmannen" className={cn("px-3 py-2 text-sm font-medium rounded-md transition-colors", pathname === "/voor-vakmannen" ? "text-[#003DA5] bg-[#003DA5]/8" : "text-[#1A1A2E] hover:text-[#003DA5] hover:bg-[#003DA5]/5")}>
              Vakman worden
            </Link>
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-2">
            {/* Language */}
            <div className="relative hidden md:block">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1 px-2 py-1.5 text-xs font-medium text-[#6B7280] hover:text-[#1A1A2E] rounded-md hover:bg-[#F5F3EF] transition-colors"
              >
                <Globe className="h-3.5 w-3.5" />
                NL
                <ChevronDown className="h-3 w-3" />
              </button>
              {langOpen && (
                <div className="absolute top-full right-0 mt-1 w-40 bg-white border border-[#E8E4DC] rounded-lg shadow-[0_4px_12px_rgba(0,0,0,0.10)] py-1 z-50">
                  {LANGUAGES.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => setLangOpen(false)}
                      className={cn(
                        "block w-full text-left px-3 py-1.5 text-sm hover:bg-[#003DA5]/5 transition-colors",
                        l.code === "nl" ? "text-[#003DA5] font-semibold" : "text-[#1A1A2E]"
                      )}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Link href="tel:+31201234567" className="hidden md:flex items-center gap-1 text-xs text-[#6B7280] hover:text-[#003DA5] transition-colors">
              <Phone className="h-3.5 w-3.5" />
              020-123 4567
            </Link>

            <Link href="/inloggen">
              <Button variant="ghost" size="sm" className="hidden md:flex gap-1.5">
                <User className="h-4 w-4" />
                Inloggen
              </Button>
            </Link>

            <Link href="/dashboard">
              <Button variant="ghost" size="sm" className="hidden md:flex gap-1.5">
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </Button>
            </Link>

            <Link href="/aanmelden">
              <Button size="sm" className="hidden md:block">Aanmelden</Button>
            </Link>

            {/* Mobile burger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-md text-[#1A1A2E] hover:bg-[#F5F3EF]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-[#E8E4DC] py-4 space-y-1 animate-fade-up">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2 text-sm font-medium text-[#1A1A2E] hover:text-[#003DA5] hover:bg-[#003DA5]/5 rounded-md"
              >
                {l.label}
              </Link>
            ))}
            <Link href="/geen-commissie" onClick={() => setMobileOpen(false)} className="block px-3 py-2 text-sm font-medium text-[#1A1A2E] hover:text-[#003DA5] hover:bg-[#003DA5]/5 rounded-md">
              Geen commissie
            </Link>
            <Link href="/voor-vakmannen" onClick={() => setMobileOpen(false)} className="block px-3 py-2 text-sm font-medium text-[#1A1A2E] hover:text-[#003DA5] hover:bg-[#003DA5]/5 rounded-md">
              Vakman worden
            </Link>
            <div className="flex gap-2 pt-2">
              <Link href="/inloggen" className="flex-1"><Button variant="outline" size="sm" className="w-full">Inloggen</Button></Link>
              <Link href="/aanmelden" className="flex-1"><Button size="sm" className="w-full">Aanmelden</Button></Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

import type { Metadata } from "next";
import "./globals.css";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { VakAIWidget } from "@/components/vak-ai-widget";

export const metadata: Metadata = {
  title: "ThuisService — Vakmannen zonder commissie",
  description: "Het enige Nederlandse platform zonder commissie. Gecertificeerde vakmannen voor schoonmaak, klussen, elektra en meer. Boek direct, betaal eerlijk.",
  keywords: "schoonmaak, loodgieter, elektricien, klusjesman, nederland, geen commissie, thuisservice",
  openGraph: {
    title: "ThuisService — Vakmannen zonder commissie",
    description: "Gecertificeerde vakmannen, €0 platformkosten",
    locale: "nl_NL",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl" className="h-full">
      <body className="min-h-full flex flex-col bg-[#F5F3EF]">
        <Navigation />
        <div className="flex-1">{children}</div>
        <Footer />
        <VakAIWidget />
      </body>
    </html>
  );
}

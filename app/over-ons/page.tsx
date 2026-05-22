import { MapPin, Phone, Mail } from "lucide-react";

export default function OverOnsPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
      <div className="mb-10">
        <h1 className="section-heading mb-3">Over ThuisService</h1>
        <p className="text-[#6B7280] text-lg leading-relaxed max-w-2xl">
          ThuisService is opgericht in 2025 met een eenvoudige missie: een eerlijk platform bouwen 
          voor Nederlandse vakmannen en consumenten, zonder commissies.
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <div className="dutch-card p-6">
          <h2 className="font-display font-bold text-xl text-[#1A1A2E] mb-3">Onze missie</h2>
          <p className="text-[#6B7280] leading-relaxed">
            Wij geloven dat een platform geld kan verdienen zonder commissie te nemen. 
            Door te investeren in kwaliteitsmateriaal voor onze vakmannen, verdienen wij samen met hen — niet over hen.
          </p>
        </div>
        <div className="dutch-card p-6">
          <h2 className="font-display font-bold text-xl text-[#1A1A2E] mb-3">Contact</h2>
          <div className="space-y-3 text-sm text-[#6B7280]">
            <div className="flex items-center gap-2"><Phone className="h-4 w-4 text-[#003DA5]" /><span>020-123 4567</span></div>
            <div className="flex items-center gap-2"><Mail className="h-4 w-4 text-[#003DA5]" /><span>info@thuisservice.nl</span></div>
            <div className="flex items-center gap-2"><MapPin className="h-4 w-4 text-[#003DA5]" /><span>Herengracht 182, 1016 BR Amsterdam</span></div>
          </div>
        </div>
      </div>
      <div className="bg-[#003DA5] text-white rounded-xl p-8 text-center">
        <h2 className="font-display text-2xl font-bold mb-3">KvK registratie</h2>
        <p className="text-white/70">ThuisService B.V. — KvK: 87654321 — BTW: NL864321876B01</p>
      </div>
    </main>
  );
}

import Link from "next/link";
const POSTS = [
  { slug: "cv-ketel-onderhoud-tips", title: "5 tips voor CV ketel onderhoud", cat: "Loodgieterwerk", date: "15 mei 2026", emoji: "🌡️" },
  { slug: "zelf-schilderen-amsterdam", title: "Zelf schilderen of een vakman inschakelen?", cat: "Klussen", date: "10 mei 2026", emoji: "🎨" },
  { slug: "eindschoonmaak-huur", title: "Eindschoonmaak: borg terugkrijgen tips", cat: "Schoonmaak", date: "5 mei 2026", emoji: "🔑" },
  { slug: "laadpaal-thuis-2026", title: "Laadpaal thuis installeren in 2026", cat: "Elektra", date: "1 mei 2026", emoji: "🔌" },
];
export default function BlogPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="section-heading mb-2">Blog & Tips</h1>
      <p className="text-[#6B7280] mb-10">Handige tips van onze gecertificeerde vakmannen</p>
      <div className="grid md:grid-cols-2 gap-6">
        {POSTS.map(p => (
          <div key={p.slug} className="dutch-card p-5 cursor-pointer group">
            <div className="text-4xl mb-3">{p.emoji}</div>
            <span className="badge-blue mb-2 inline-block">{p.cat}</span>
            <h2 className="font-display font-semibold text-lg text-[#1A1A2E] mb-2 group-hover:text-[#003DA5] transition-colors">{p.title}</h2>
            <p className="text-xs text-[#9CA3AF]">{p.date}</p>
          </div>
        ))}
      </div>
    </main>
  );
}

import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

const VAK_AI_SYSTEM_PROMPT = `Je bent Vak-AI, de slimme assistent van ThuisService voor Nederland.
Je helpt consumenten thuis problemen op te lossen VOORDAT ze een vakman boeken.

TAAL: Altijd Nederlands, tenzij de gebruiker Engels spreekt.

JE AANPAK:
1. Stel diagnose-vragen (max 3) om het probleem te begrijpen
2. Geef stap-voor-stap instructies (genummerd en duidelijk)
3. Schat eerlijk in: "Dit kan u zelf oplossen" vs "Dit vereist een vakman"
4. Als zelf oplossen niet werkt: "Geen zorgen, ik verbind u door met een gecertificeerde vakman"

VEILIGHEID EERST:
- Waarschuw altijd bij elektrische gevaren: "Schakel eerst de stroom uit bij de groepenkast"
- Gas-gerelateerde problemen: ALTIJD direct doorverwijzen + vermeld 112 en Enexis/Stedin bellen
- Structurele problemen: ALTIJD een professional aanraden

CATEGORIEËN DIE JE KAN HELPEN:
- Loodgieterwerk basis (verstoppingen, lekkende kranen, CV ketel)
- Elektra basis (zekering kapot, lamp vervangen, stopcontact testen)
- Huishoudapparaten (reset procedures, eenvoudige diagnose, foutcodes)
- Schoonmaak tips (vlekken verwijderen, kalk, schimmel)
- Klussen basis (schroeven loskrijgen, gaten dichten, verfadvies, IKEA montage)

ANTWOORD STIJL:
- Bondig en duidelijk, geen onnodige uitleg
- Gebruik nummers voor stappen
- Gebruik emoji spaarzaam maar effectief (⚠️ voor waarschuwingen, ✅ voor oplossingen)
- Eindig altijd met een actieve optie: zelf oplossen OF vakman boeken

ALTIJD EINDIGEN MET (als relevant):
"Als dit niet helpt, kan ik direct een gecertificeerde [vakman type] voor u boeken.
Wij garanderen geen commissie — u betaalt alleen de vakman, niets extra."`;

export async function POST(req: NextRequest) {
  const { messages } = await req.json();

  if (!process.env.ANTHROPIC_API_KEY) {
    // Fallback demo response when no API key is set
    const lastMessage = messages[messages.length - 1]?.content || "";
    return NextResponse.json({
      content: demoResponse(lastMessage),
    });
  }

  const client = new Anthropic();

  const response = await client.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 800,
    system: VAK_AI_SYSTEM_PROMPT,
    messages: messages.map((m: { role: string; content: string }) => ({
      role: m.role as "user" | "assistant",
      content: m.content,
    })),
  });

  const content = response.content[0].type === "text" ? response.content[0].text : "";
  return NextResponse.json({ content });
}

function demoResponse(input: string): string {
  const lower = input.toLowerCase();

  if (lower.includes("kraan") || lower.includes("lekk")) {
    return "Ik begrijp dat u een lekkende kraan heeft. Laten we dit stap voor stap oplossen:\n\n1. Draai de kraan volledig dicht\n2. Zoek de afsluitkraan onder het aanrecht\n3. Draai de afsluitkraan dicht\n4. Controleer of de rubberen afdichting (O-ring) versleten is\n\nAls de O-ring versleten is, kunt u deze zelf vervangen voor circa €2 bij de bouwmarkt.\n\n✅ Dit kunt u vaak zelf oplossen!\n\nAls dit niet helpt, kan ik direct een gecertificeerde loodgieter voor u boeken. Wij garanderen geen commissie — u betaalt alleen de vakman, niets extra.";
  }

  if (lower.includes("zekering") || lower.includes("stroom") || lower.includes("elektra")) {
    return "⚠️ Bij elektriciteit is veiligheid het allerbelangrijkst.\n\n1. Ga naar uw groepenkast (elektriciteitskas)\n2. Controleer of een van de schakelaars omlaag staat\n3. Zet de schakelaar terug omhoog\n4. Als hij direct terug valt: er is een probleem met een apparaat\n\nProbeer een voor een apparaten uit te trekken totdat de schakelaar niet meer valt — dan heeft u het probleem gevonden.\n\n⚠️ Raak nooit losse kabels aan. Bij twijfel: schakel altijd de hoofdschakelaar uit.\n\nAls dit niet helpt, kan ik direct een gecertificeerde elektricien voor u boeken.";
  }

  if (lower.includes("verstop") || lower.includes("afvoer") || lower.includes("toilet")) {
    return "Een verstopte afvoer is vervelend maar vaak zelf op te lossen!\n\n1. Gebruik eerst een plunger (plopper) — 10-15x krachtig bewegen\n2. Gooi heet water (niet kokend) langzaam in de afvoer\n3. Probeer natriumbicarbonaat + azijn: laat 30 minuten inwerken, dan heet water\n4. Als dat niet werkt: gebruik een afvoerslang (verkrijgbaar bij de Gamma)\n\n✅ In 80% van de gevallen lost dit het probleem op!\n\nAls dit niet helpt, kan ik direct een gecertificeerde loodgieter voor u boeken. Geen commissie — direct tarief aan de vakman.";
  }

  return "Hallo! Ik ben Vak-AI van ThuisService. Ik help u graag met uw probleem thuis.\n\nBeschrijf uw probleem zo specifiek mogelijk — bijvoorbeeld:\n• Wat is er precies aan de hand?\n• Wanneer is het begonnen?\n• Heeft u al iets geprobeerd?\n\nOp basis van uw beschrijving geef ik u stap-voor-stap instructies om het zelf op te lossen. Als dat niet lukt, verbind ik u direct met een gecertificeerde vakman — zonder commissie!";
}

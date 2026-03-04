import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  ArrowRight, BarChart3, Bot, CheckCircle2, FileText,
  Layers, LayoutDashboard, Plug, Users, Zap,
} from "lucide-react";

const modules = [
  {
    id: "leads",
    icon: Users,
    screenshot: "/images/screenshot-leads.png",
    title: "Lead management",
    subtitle: "Eén overzicht voor alle leads.",
    desc: "Breng al je leads samen vanuit alle bronnen — website, portalen, Realworks, telefoon. Volg elke lead door de hele funnel, wijs ze toe aan collega's en zie precies wat er speelt.",
    items: [
      "Leads automatisch binnenhalen vanuit alle bronnen",
      "Toewijzing aan medewerkers met één klik",
      "Visuele pipeline per fase",
      "Volledige leadhistorie en notities",
      "Cross- en upsell mogelijkheden bewaken",
    ],
  },
  {
    id: "automation",
    icon: Zap,
    screenshot: "/images/screenshot-automation.png",
    title: "Marketing Automation",
    subtitle: "Opvolging die niet vergeet.",
    desc: "Stel workflows in en KeyVue doet de rest. Automatische e-mails, taakherinneringen, leadscoring — allemaal zonder dat jij er elke keer naar hoeft te kijken.",
    items: [
      "Automatische opvolging per fase",
      "E-mailcampagnes op basis van gedrag",
      "Leadscoring en prioritering",
      "Taakautomatisering voor het hele team",
      "Koppeling met ActiveCampaign mogelijk",
    ],
  },
  {
    id: "rapportages",
    icon: BarChart3,
    screenshot: "/images/screenshot-rapportages.png",
    title: "Rapportages & Power BI",
    subtitle: "Microsoft Power BI, zonder aparte licentie.",
    desc: "Power BI zit standaard in KeyVue. Je opent het dashboard en de data staat er al in — jouw leads, jouw team, jouw pipeline.",
    items: [
      "Teamprestaties per medewerker",
      "ROI per leadbron en campagne",
      "Omzetforecast op basis van echte pipeline",
      "Dagelijkse rapportage in jouw mailbox",
      "Operational insights op één scherm",
    ],
  },
  {
    id: "realworks",
    icon: Plug,
    screenshot: "/images/screenshot-realworks.png",
    title: "Realworks koppeling",
    subtitle: "Wat in Realworks staat, staat in KeyVue.",
    desc: "De koppeling werkt in beide richtingen. Objecten, klantdata en leads zijn gesynchroniseerd. Je voert iets één keer in, en dat is het.",
    items: [
      "Automatische datasynchronisatie",
      "Objectkoppeling per lead",
      "Bezichtigingen automatisch bijhouden",
      "Aankoop- en verkooptrajecten bewaken",
      "Geen handmatige exports meer",
    ],
  },
  {
    id: "dashboard",
    icon: LayoutDashboard,
    screenshot: "/images/screenshot-dashboard.png",
    title: "Persoonlijk dashboard",
    subtitle: "Iedereen ziet wat hij of zij nodig heeft.",
    desc: "Van directeur tot makelaar — ieder teamlid heeft zijn eigen overzicht. Taken, leads, afspraken en prestaties op één scherm.",
    items: [
      "Persoonlijke taaklijst en agenda",
      "Eigen leadoverzicht per medewerker",
      "Doelen instellen en bijhouden",
      "Teamoverzicht voor managers",
      "Mobiel volledig bruikbaar",
    ],
  },
  {
    id: "docflow",
    icon: FileText,
    screenshot: "/images/screenshot-docflow.png",
    title: "DocFlow — Dynamische documenten",
    subtitle: "Van Realworks-data naar PDF in seconden.",
    desc: "Genereer woningbrochures, offertes en andere documenten automatisch op basis van realtime Realworks-data. Gebruik je eigen sjablonen of kies uit de gratis bibliotheek.",
    items: [
      "Automatisch gevulde woningbrochures",
      "Uniforme documenten voor het hele team",
      "Gratis sjablonenpakket inbegrepen",
      "Maatwerk templates mogelijk",
      "Direct downloadbaar als PDF",
    ],
  },
  {
    id: "pipeline",
    icon: Layers,
    screenshot: "/images/screenshot-pipeline.png",
    title: "Sales pijplijnen",
    subtitle: "Stuur je sales aan, niet bijhouden.",
    desc: "Definieer je eigen fases, stel doelen per fase in en zie precies waar leads in de funnel zitten. Inclusief commissie-inzicht.",
    items: [
      "Aanpasbare pijplijnfases",
      "Commissieoverzicht per deal",
      "Kans-inschatting per lead",
      "Bottleneck-signalering",
      "Historische vergelijking",
    ],
  },
  {
    id: "ai",
    icon: Bot,
    screenshot: "/images/screenshot-ai.png",
    title: "AI-assistent",
    subtitle: "AI als onderdeel van het platform.",
    desc: "KeyVue's AI helpt je leads prioriteren, e-mails schrijven en kansen in de pipeline signaleren. Je hoeft er niets extra voor aan te schaffen.",
    items: [
      "Automatische leadscoring via AI",
      "Schrijfhulp voor e-mails en berichten",
      "Kansen en risico's in de pipeline",
      "Voorspellende inzichten",
      "Continu lerende modellen",
    ],
  },
];

export default function FunctiesPage() {
  return (
    <>
      <section className="kv-hero-bg text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Badge className="mb-6 bg-[#00a28d]/20 text-[#4dd9c5] border-[#00a28d]/30">
            Alles inbegrepen
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6 max-w-2xl">
            Elke functie die je nodig hebt. Geen die je niet nodig hebt.
          </h1>
          <p className="text-lg text-white/70 max-w-xl mb-8">
            KeyVue is gebouwd voor makelaars. Alle modules werken op elkaar — je hoeft niets te koppelen of apart in te stellen.
          </p>
          <Button className="bg-[#00a28d] hover:bg-[#007d6e] text-white" size="lg" asChild>
            <Link href="/demo">Plan een demo <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-24">
            {modules.map((mod, i) => (
              <div key={mod.id} id={mod.id} className={`grid lg:grid-cols-2 gap-16 items-center ${i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#00a28d]/10 flex items-center justify-center mb-6">
                    <mod.icon className="h-6 w-6 text-[#00a28d]" />
                  </div>
                  <Badge variant="outline" className="mb-3 text-[#00a28d] border-[#00a28d]/30">{mod.title}</Badge>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-4">{mod.subtitle}</h2>
                  <p className="text-muted-foreground text-lg leading-relaxed mb-6">{mod.desc}</p>
                  <ul className="flex flex-col gap-3">
                    {mod.items.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-[#00a28d] shrink-0 mt-0.5" />
                        <span className="text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="kv-browser-chrome border border-gray-200/80 shadow-xl">
                  <div className="kv-browser-bar">
                    <div className="kv-browser-dots">
                      <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                      <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                      <div className="w-3 h-3 rounded-full bg-[#28c840]" />
                    </div>
                    <div className="kv-browser-url">app.keyvue.nl</div>
                  </div>
                  <div className="relative w-full h-[300px] bg-gray-50">
                    <Image
                      src={mod.screenshot}
                      alt={mod.title}
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                </div>
                {i < modules.length - 1 && <Separator className="lg:col-span-2 mt-8" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="kv-hero-bg text-white py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Zie het zelf in actie</h2>
          <p className="text-white/70 text-lg mb-8">Plan een demo van 30 minuten. We laten je alle functies live zien op basis van jouw situatie.</p>
          <Button className="bg-[#00a28d] hover:bg-[#007d6e] text-white" size="lg" asChild>
            <Link href="/demo">Demo inplannen <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </section>
    </>
  );
}

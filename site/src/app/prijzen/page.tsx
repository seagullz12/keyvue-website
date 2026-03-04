import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const plans = [
  {
    name: "Starter",
    tagline: "Slim beginnen",
    desc: "Alle essentials om direct met KeyVue te starten. Ideaal voor kleinere kantoren.",
    highlighted: false,
    features: [
      "Lead management",
      "Realworks koppeling",
      "Persoonlijk dashboard",
      "Basisrapportages",
      "E-mail support",
      "Onboarding inbegrepen",
    ],
  },
  {
    name: "Professional",
    tagline: "De meest gekozen optie",
    desc: "Alles uit Starter plus marketing automation, Power BI en uitgebreide analytics.",
    highlighted: true,
    features: [
      "Alles uit Starter",
      "Marketing Automation",
      "Microsoft Power BI inbegrepen",
      "Sales pijplijnen",
      "AI-assistent",
      "DocFlow documenten",
      "Telefonische support",
      "Maandelijkse rapportage-review",
    ],
  },
  {
    name: "Premium+",
    tagline: "Voor marktleiders",
    desc: "Het complete pakket. Inclusief een jaar persoonlijke KeyBoost-begeleiding.",
    highlighted: false,
    features: [
      "Alles uit Professional",
      "KeyBoost begeleiding (1 jaar)",
      "Vast aanspreekpunt",
      "Train-de-trainer sessies",
      "Maatwerk rapportages",
      "Prioriteitssupport",
      "Strategisch partnerschap",
      "Onbeperkte vestigingen",
    ],
  },
];

const faqs = [
  {
    q: "Kan ik upgraden of downgraden?",
    a: "Ja, je kunt op elk moment upgraden. Downgraden kan aan het einde van jouw licentietermijn.",
  },
  {
    q: "Wat is de 'Hartelijk welkom'-regeling?",
    a: "Nieuwe klanten kunnen kennismaken met KeyVue tegen een speciaal introductietarief. Vraag een demo aan voor meer info.",
  },
  {
    q: "Is er een minimale contractduur?",
    a: "Nee. KeyVue is opzegbaar per betalingsperiode — maandelijks, kwartaal of jaarlijks.",
  },
  {
    q: "Zijn er extra kosten?",
    a: "De prijs is inclusief onboarding en support. Add-ons zoals DocFlow (€29/vestiging/maand) en de Virtuele Collega (€275/vestiging/maand) zijn optioneel.",
  },
  {
    q: "Is er een proefperiode?",
    a: "We bieden een gratis demo aan zodat je KeyVue volledig kunt ervaren. Neem contact op voor de actuele proefperiode-mogelijkheden.",
  },
];

export default function PrijzenPage() {
  return (
    <>
      <section className="kv-hero-bg text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="mb-6 bg-[#00a28d]/20 text-[#4dd9c5] border-[#00a28d]/30">
            Transparante prijzen
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
            Kies het pakket dat bij jouw kantoor past
          </h1>
          <p className="text-lg text-white/70 max-w-xl mx-auto">
            Vaste prijs, geen verborgen kosten. Opzegbaar per betalingsperiode. Onboarding zit er altijd bij.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            {plans.map((plan) => (
              <Card
                key={plan.name}
                className={`relative flex flex-col ${plan.highlighted ? "border-[#00a28d] shadow-xl" : "border shadow-sm"}`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-[#00a28d] text-white">Meest gekozen</Badge>
                  </div>
                )}
                <CardContent className="p-7 flex flex-col flex-1">
                  <div className="mb-6">
                    <p className="text-xs font-medium text-[#00a28d] uppercase tracking-wider mb-1">{plan.tagline}</p>
                    <h2 className="text-2xl font-bold mb-2">{plan.name}</h2>
                    <p className="text-sm text-muted-foreground leading-relaxed">{plan.desc}</p>
                  </div>
                  <ul className="flex flex-col gap-3 mb-8 flex-1">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <CheckCircle2 className="h-4 w-4 text-[#00a28d] shrink-0 mt-0.5" />
                        <span className="text-sm">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className={`w-full ${plan.highlighted ? "bg-[#00a28d] hover:bg-[#007d6e] text-white" : ""}`}
                    variant={plan.highlighted ? "default" : "outline"}
                    asChild
                  >
                    <Link href="/demo">
                      Vraag een demo aan <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          <p className="text-center text-sm text-muted-foreground mt-8">
            Prijzen op aanvraag. Plan een demo voor een offerte op maat.
          </p>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-center mb-10">Veelgestelde vragen over prijzen</h2>
          <Accordion type="single" collapsible>
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`}>
                <AccordionTrigger className="text-left">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="kv-hero-bg text-white py-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Weet je nog niet welk pakket bij je past?</h2>
          <p className="text-white/70 mb-8">Dat is prima. Plan een gesprek en we kijken samen naar jouw situatie.</p>
          <Button className="bg-[#00a28d] hover:bg-[#007d6e] text-white" size="lg" asChild>
            <Link href="/demo">Gratis adviesgesprek <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </section>
    </>
  );
}

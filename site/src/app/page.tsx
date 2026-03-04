import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
  ArrowRight,
  BarChart3,
  Bot,
  CheckCircle2,
  ChevronRight,
  FileText,
  Layers,
  LayoutDashboard,
  Plug,
  Shield,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";

const stats = [
  { value: "750+", label: "Makelaarskantoren" },
  { value: "2016", label: "Actief sinds" },
  { value: "Power BI", label: "Gratis inbegrepen" },
  { value: "24/7", label: "Virtuele collega" },
];

const features = [
  {
    icon: Users,
    title: "Lead management",
    desc: "Alle leads op één plek. Volg elke stap, wijs ze toe aan collega's en mis nooit meer een kans.",
  },
  {
    icon: Zap,
    title: "Marketing Automation",
    desc: "Automatiseer opvolging, e-mails en taken. Jouw virtuele collega werkt dag en nacht door.",
  },
  {
    icon: BarChart3,
    title: "Power BI rapportages",
    desc: "Geavanceerde analyses gratis inbegrepen. Zie teamresultaten, ROI en forecasts in real time.",
  },
  {
    icon: Plug,
    title: "Realworks koppeling",
    desc: "Geen dubbel werk. Leads, objecten en klantdata stromen automatisch vanuit Realworks.",
  },
  {
    icon: LayoutDashboard,
    title: "Persoonlijk dashboard",
    desc: "Ieder teamlid ziet precies wat hij of zij nodig heeft. Alles op maat, alles overzichtelijk.",
  },
  {
    icon: FileText,
    title: "DocFlow documenten",
    desc: "Genereer woningbrochures en documenten automatisch met realtime data. PDF-klaar in seconden.",
  },
  {
    icon: Layers,
    title: "Sales pijplijnen",
    desc: "Stuur jouw verkoopproces aan met duidelijke fases. Weet altijd hoe de commissies staan.",
  },
  {
    icon: Bot,
    title: "AI-assistent",
    desc: "Kunstmatige intelligentie ingebouwd. Laat AI leads kwalificeren en prioriteren voor je team.",
  },
];

const benefits = [
  "Speciaal gebouwd voor makelaardij & hypotheek",
  "Gebouwd en gehost in Nederland — AVG-proof",
  "Gekoppeld aan Realworks — data hoef je maar één keer in te voeren",
  "Onboarding altijd inbegrepen",
  "Opzegbaar per betalingsperiode",
  "Ruim 750 kantoren gingen je voor",
];

const faqs = [
  {
    q: "Hoe snel verdien ik mijn licentiekosten terug?",
    a: "In de praktijk zien we dat de gemiddelde makelaar de jaarlicentie er al in het eerste kwartaal uit heeft. KeyVue zorgt voor minder verloren leads, meer afspraken en snellere deals.",
  },
  {
    q: "Werkt KeyVue samen met Realworks?",
    a: "Ja, volledig. Leads, objecten en klantdata synchroniseren automatisch. Geen dubbel invoeren, geen handmatige exports.",
  },
  {
    q: "Wat is de contractduur?",
    a: "KeyVue is opzegbaar per betalingsperiode. Kies je voor maandelijkse betaling? Dan kun je elke maand opzeggen. Kwartaal? Per kwartaal.",
  },
  {
    q: "Kunnen wij een demo krijgen?",
    a: "Absoluut. Plan via de knop hieronder een vrijblijvende demo in — online of bij ons op kantoor in Alkmaar.",
  },
  {
    q: "Is KeyVue geschikt voor grote kantoren?",
    a: "Zeker. KeyVue schaalt mee van één vestiging tot een keten. Onze Premium+ licentie is speciaal voor kantoren die het maximum willen halen.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="kv-hero-bg text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-6 bg-[#00a28d]/20 text-[#4dd9c5] border-[#00a28d]/30 hover:bg-[#00a28d]/20">
                #1 platform voor de makelaardij · 750+ kantoren
              </Badge>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight mb-6">
                Meer deals.{" "}
                <span className="text-[#00a28d]">Minder handwerk.</span>
                <br />
                Zo werkt KeyVue.
              </h1>
              <p className="text-lg sm:text-xl text-white/70 leading-relaxed mb-10">
                Alle leads op één plek, opvolging loopt automatisch en je hebt altijd zicht op wat er speelt. Gebouwd voor makelaars, hypotheek- en assurantieadviseurs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-[#00a28d] hover:bg-[#007d6e] text-white text-base px-8 h-12"
                  asChild
                >
                  <Link href="/demo">
                    Plan een gratis demo <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/20 text-white bg-white/5 hover:bg-white/10 text-base px-8 h-12"
                  asChild
                >
                  <Link href="/functies">Bekijk alle functies</Link>
                </Button>
              </div>
              <p className="mt-4 text-sm text-white/40">
                Vrijblijvend · geen verplichtingen · opzegbaar per periode
              </p>
            </div>
            <div className="relative hidden lg:block">
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                <Image
                  src="/images/hero-screenshot.jpg"
                  alt="KeyVue dashboard"
                  width={900}
                  height={600}
                  className="w-full h-auto"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ────────────────────────────────────────────────── */}
      <section className="border-b bg-[#0f1923]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10">
            {stats.map((s) => (
              <div key={s.label} className="px-8 py-8 text-center text-white">
                <div className="text-3xl font-bold text-[#00a28d] mb-1">{s.value}</div>
                <div className="text-sm text-white/50">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROBLEM → SOLUTION ───────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge variant="outline" className="mb-4 text-[#00a28d] border-[#00a28d]/30">
                Herken jij dit?
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-6">
                Leads bijhouden in Excel. Opvolging vergeten. Geen idee wat je team doet.
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                De meeste makelaars werken met een lappendeken van systemen: één voor leads, een ander voor e-mail, Excel voor de rapportage en Realworks voor de objecten. Informatie die niet klopt, collega's die langs elkaar heen werken en leads die tussen wal en schip vallen.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                KeyVue is één systeem waar alles in zit. Leads, opvolging, rapportage en de Realworks-koppeling. Gebouwd voor makelaars, niet voor een generiek CRM dat toevallig ook in jouw branche wordt verkocht.
              </p>
            </div>
            <div className="kv-section-accent rounded-2xl p-8 lg:p-10">
              <h3 className="font-semibold text-lg mb-6">Met KeyVue ben jij in control</h3>
              <ul className="flex flex-col gap-4">
                {benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-[#00a28d] mt-0.5 shrink-0" />
                    <span className="text-sm leading-relaxed">{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES GRID ────────────────────────────────────────── */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="outline" className="mb-4 text-[#00a28d] border-[#00a28d]/30">
              Alles inbegrepen
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              Alles wat je nodig hebt, niets wat je niet nodig hebt
            </h2>
            <p className="text-muted-foreground text-lg">
              Geen vijf losse tools die je handmatig aan elkaar knoopt. Eén systeem waar alles in zit.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <Card key={f.title} className="border-0 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="w-10 h-10 rounded-lg bg-[#00a28d]/10 flex items-center justify-center mb-4">
                    <f.icon className="h-5 w-5 text-[#00a28d]" />
                  </div>
                  <h3 className="font-semibold mb-2">{f.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-10">
            <Button variant="outline" asChild>
              <Link href="/functies">
                Bekijk alle functies <ChevronRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── SOCIAL PROOF ─────────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge variant="outline" className="mb-4 text-[#00a28d] border-[#00a28d]/30">
                Klanten aan het woord
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-8">
                Meer dan 750 kantoren werken dagelijks met KeyVue
              </h2>
              <blockquote className="border-l-4 border-[#00a28d] pl-6 mb-6">
                <p className="text-lg leading-relaxed text-muted-foreground italic mb-4">
                  &ldquo;Ik heb talloze tools geprobeerd. KeyVue springt er echt bovenuit. Het maakt de dagelijkse werkzaamheden efficiënter en gestroomlijnder. De conversieverbeteringen zijn de kers op de taart.&rdquo;
                </p>
                <footer className="font-semibold text-sm">
                  Gert de Koning
                  <span className="font-normal text-muted-foreground ml-2">— KeyVue klant</span>
                </footer>
              </blockquote>
              <div className="flex gap-6 mt-8">
                <div>
                  <div className="text-2xl font-bold text-[#00a28d]">+23%</div>
                  <div className="text-sm text-muted-foreground">Meer afspraken</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#00a28d]">+18%</div>
                  <div className="text-sm text-muted-foreground">Meer deals</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#00a28d]">+31%</div>
                  <div className="text-sm text-muted-foreground">Meer omzet</div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: TrendingUp, title: "Omzetgroei", desc: "Gemiddeld terugverdiend binnen het eerste kwartaal." },
                { icon: Shield, title: "AVG-proof", desc: "Gebouwd en gehost in Nederland. Jouw data is veilig." },
                { icon: Users, title: "750+ kantoren", desc: "De grootste makelaars in Nederland kozen al voor KeyVue." },
                { icon: Zap, title: "Snel live", desc: "Onboarding inclusief. Binnen dagen operationeel." },
              ].map((item) => (
                <Card key={item.title} className="border shadow-sm">
                  <CardContent className="p-5">
                    <item.icon className="h-6 w-6 text-[#00a28d] mb-3" />
                    <h3 className="font-semibold text-sm mb-1">{item.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── POWER BI ─────────────────────────────────────────────── */}
      <section className="py-24 kv-section-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="outline" className="mb-4 text-[#00a28d] border-[#00a28d]/30">
              Gratis inbegrepen
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-6">
              Microsoft Power BI — gratis inbegrepen in KeyVue
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Microsoft Power BI zit standaard in KeyVue. Je hebt er geen aparte licentie voor nodig en geen IT-project om het te laten werken. Vanaf de eerste dag heb je toegang tot interactieve dashboards op basis van jouw eigen data.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 text-left mb-10">
              {[
                "Teamprestaties per medewerker",
                "ROI per leadbron",
                "Omzetforecast op basis van echte cijfers",
                "Bottlenecks zichtbaar in één oogopslag",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-[#00a28d] shrink-0" />
                  <span className="text-sm">{item}</span>
                </div>
              ))}
            </div>
            <Button className="bg-[#00a28d] hover:bg-[#007d6e] text-white" size="lg" asChild>
              <Link href="/demo">Bekijk een live demo <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── PRICING CTA ──────────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              Klaar om te starten?
            </h2>
            <p className="text-muted-foreground text-lg">
              Kies het pakket dat bij jouw kantoor past. Opzegbaar per periode, onboarding altijd inbegrepen.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              {
                name: "Starter",
                desc: "Voor kleine kantoren die willen starten met slim leadbeheer.",
                cta: "Begin met Starter",
                highlighted: false,
              },
              {
                name: "Professional",
                desc: "Het populairste pakket. Alles wat een groeiend kantoor nodig heeft.",
                cta: "Kies Professional",
                highlighted: true,
              },
              {
                name: "Premium+",
                desc: "Voor marktleiders. Inclusief KeyBoost-begeleiding een heel jaar lang.",
                cta: "Vraag Premium+ aan",
                highlighted: false,
              },
            ].map((plan) => (
              <Card
                key={plan.name}
                className={`relative ${plan.highlighted ? "border-[#00a28d] shadow-lg scale-[1.02]" : "border shadow-sm"}`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-[#00a28d] text-white">Meest gekozen</Badge>
                  </div>
                )}
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg mb-2">{plan.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">{plan.desc}</p>
                  <Button
                    className={`w-full ${plan.highlighted ? "bg-[#00a28d] hover:bg-[#007d6e] text-white" : ""}`}
                    variant={plan.highlighted ? "default" : "outline"}
                    asChild
                  >
                    <Link href="/prijzen">{plan.cta}</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          <p className="text-center text-sm text-muted-foreground mt-6">
            Bekijk alle details en prijzen op de{" "}
            <Link href="/prijzen" className="text-[#00a28d] hover:underline">
              prijzenpagina
            </Link>
          </p>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────── */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight mb-4">Veelgestelde vragen</h2>
            <p className="text-muted-foreground">Staat jouw vraag er niet bij? Bel ons op 085-3030039.</p>
          </div>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`}>
                <AccordionTrigger className="text-left font-medium">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────────────── */}
      <section className="kv-hero-bg text-white py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-6">
            Wil je weten wat KeyVue voor jouw kantoor doet?
          </h2>
          <p className="text-white/70 text-lg mb-10">
            Plan een demo van 30 minuten. We laten je zien hoe het werkt voor een kantoor zoals het jouwe, inclusief de Realworks-koppeling.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-[#00a28d] hover:bg-[#007d6e] text-white px-10 h-12 text-base" asChild>
              <Link href="/demo">
                Plan een demo <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/20 text-white bg-white/5 hover:bg-white/10 px-10 h-12 text-base"
              asChild
            >
              <a href="tel:0853030039">Bel ons: 085-3030039</a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

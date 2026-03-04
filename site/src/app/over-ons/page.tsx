import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, MapPin, Server, Shield, Users } from "lucide-react";

export default function OverOnsPage() {
  return (
    <>
      <section className="kv-hero-bg text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Badge className="mb-6 bg-[#00a28d]/20 text-[#4dd9c5] border-[#00a28d]/30">Over ons</Badge>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6 max-w-2xl">
            We bouwen software die makelaars écht verder helpt
          </h1>
          <p className="text-lg text-white/70 max-w-xl">
            KeyVue is een product van INVESL B.V., opgericht in 2016 vanuit de overtuiging dat makelaars beter gereedschap verdienen.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight mb-6">Waarom KeyVue bestaat</h2>
              <div className="flex flex-col gap-5 text-muted-foreground text-lg leading-relaxed">
                <p>
                  KeyVue begon vanuit een eenvoudige observatie: makelaars besteden veel tijd aan bijhouden wat er met leads gebeurt, en te weinig tijd aan de leads zelf. Excel, losse e-mailtools, Realworks en een CRM dat eigenlijk voor een andere branche is gebouwd. Het werkt, maar het kost meer energie dan het oplevert.
                </p>
                <p>
                  Meer dan 750 makelaarskantoren werken nu met KeyVue. Zelfstandige makelaars, maar ook ketens met meerdere vestigingen. Wat ze gemeen hebben: ze wilden één systeem in plaats van vijf.
                </p>
                <p>
                  We zijn geen generiek CRM dat toevallig ook voor makelaars wordt verkocht. De Realworks-koppeling, de workflows en de rapportages zijn gebouwd op basis van hoe makelaars echt werken.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-8">
                {[
                  { icon: Users, title: "750+ kantoren", desc: "Makelaars en adviseurs vertrouwen op KeyVue." },
                  { icon: MapPin, title: "100% Nederlands", desc: "Gebouwd, gehost en ondersteund vanuit Nederland." },
                  { icon: Server, title: "99.9% uptime", desc: "Hosted in Amsterdam en Delft." },
                  { icon: Shield, title: "AVG-proof", desc: "Privacy staat altijd voorop. Jouw data is veilig." },
                ].map((item) => (
                  <Card key={item.title} className="border shadow-sm">
                    <CardContent className="p-5">
                      <item.icon className="h-5 w-5 text-[#00a28d] mb-2" />
                      <h3 className="font-semibold text-sm mb-1">{item.title}</h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <div className="flex items-center gap-6 mt-8">
                <Image src="/images/cert-iso27001.png" alt="ISO 27001" width={60} height={60} className="object-contain opacity-70" />
                <Image src="/images/cert-nen7510.png" alt="NEN 7510" width={60} height={60} className="object-contain opacity-70" />
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl self-stretch">
              <div className="relative w-full h-full min-h-[400px]">
                <Image
                  src="/images/kv-office.png"
                  alt="KeyVue kantoor"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold tracking-tight mb-6">Onze visie</h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              AI maakt al deel uit van KeyVue, niet als een marketingterm maar als iets wat dagelijks werk afneemt — leadscoring, prioritering, schrijfhulp. We blijven dat uitbreiden, maar altijd op een manier die direct bruikbaar is.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              We zijn geen softwarebedrijf dat toevallig makelaars als klant heeft. Ons team kent de branche. Als iets niet goed werkt in de praktijk, horen we dat snel en passen we het aan.
            </p>
          </div>
        </div>
      </section>

      <section className="kv-hero-bg text-white py-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Maak kennis met ons team</h2>
          <p className="text-white/70 mb-8">
            Plan een gesprek van 30 minuten. We laten je zien hoe KeyVue werkt en beantwoorden al je vragen.
          </p>
          <Button className="bg-[#00a28d] hover:bg-[#007d6e] text-white" size="lg" asChild>
            <Link href="/demo">Plan een gesprek <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </section>
    </>
  );
}

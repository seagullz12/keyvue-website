import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Clock, Phone, Video } from "lucide-react";

export default function DemoPage() {
  return (
    <>
      <section className="kv-hero-bg text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Badge className="mb-6 bg-[#00a28d]/20 text-[#4dd9c5] border-[#00a28d]/30">Vrijblijvend</Badge>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6 max-w-2xl">
            Zie KeyVue in actie — op jouw kantoor of online
          </h1>
          <p className="text-lg text-white/70 max-w-xl">
            Plan een gratis demo van 30 minuten. We laten je zien hoe KeyVue werkt voor kantoren zoals het jouwe.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Form placeholder */}
            <div>
              <h2 className="text-2xl font-bold mb-8">Plan jouw demo in</h2>
              <Card className="border shadow-sm">
                <CardContent className="p-8">
                  <div className="flex flex-col gap-5">
                    {[
                      { label: "Naam", placeholder: "Jan de Vries", type: "text" },
                      { label: "Kantoor", placeholder: "Makelaarskantoor BV", type: "text" },
                      { label: "E-mail", placeholder: "jan@kantoor.nl", type: "email" },
                      { label: "Telefoon", placeholder: "06-12345678", type: "tel" },
                    ].map((field) => (
                      <div key={field.label}>
                        <label className="block text-sm font-medium mb-1.5">{field.label}</label>
                        <input
                          type={field.type}
                          placeholder={field.placeholder}
                          className="w-full rounded-lg border border-input px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#00a28d]/40 transition-shadow"
                        />
                      </div>
                    ))}
                    <Button className="bg-[#00a28d] hover:bg-[#007d6e] text-white w-full mt-2 h-11" type="submit">
                      Demo aanvragen
                    </Button>
                    <p className="text-xs text-center text-muted-foreground">
                      Vrijblijvend · geen verplichtingen · we bellen je binnen 1 werkdag
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* What to expect */}
            <div>
              <h2 className="text-2xl font-bold mb-8">Wat kun je verwachten?</h2>
              <div className="flex flex-col gap-6 mb-10">
                {[
                  { icon: Clock, title: "30 minuten", desc: "We stemmen de demo af op jouw situatie. Geen standaardpresentatie." },
                  { icon: Video, title: "Online of op locatie", desc: "Via videocall of bij ons in Alkmaar — wat voor jou het beste werkt." },
                  { icon: CheckCircle2, title: "Live Realworks-koppeling", desc: "We laten zien hoe jouw data er in KeyVue uitziet. Geen verzonnen testdata." },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#00a28d]/10 flex items-center justify-center shrink-0">
                      <item.icon className="h-5 w-5 text-[#00a28d]" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{item.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-xl bg-gray-50 p-6">
                <p className="font-semibold mb-1">Liever direct bellen?</p>
                <a href="tel:0853030039" className="flex items-center gap-2 text-[#00a28d] font-medium hover:underline">
                  <Phone className="h-4 w-4" />
                  085-3030039
                </a>
                <p className="text-sm text-muted-foreground mt-2">Ma–vr, 9:00–17:30</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

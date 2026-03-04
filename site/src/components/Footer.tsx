import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { Phone, Mail, MapPin } from "lucide-react";

const footerLinks = {
  Product: [
    { label: "Functies", href: "/functies" },
    { label: "Add-ons", href: "/add-ons" },
    { label: "Prijzen", href: "/prijzen" },
    { label: "Knowledgebase", href: "/knowledge-base" },
  ],
  Bedrijf: [
    { label: "Over ons", href: "/over-ons" },
    { label: "Ons team", href: "/team" },
    { label: "Begin vandaag", href: "/demo" },
    { label: "Contact", href: "/contact" },
  ],
  Juridisch: [
    { label: "Privacy", href: "/privacy" },
    { label: "Cookies", href: "/cookie" },
    { label: "Voorwaarden", href: "/voorwaarden" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-[#0f1923] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#00a28d] flex items-center justify-center">
                <span className="text-white font-bold text-sm">KV</span>
              </div>
              <span className="font-bold text-xl">KeyVue</span>
            </div>
            <p className="text-sm text-white/60 leading-relaxed max-w-sm mb-6">
              Het #1 CRM en Marketing Automation platform voor makelaars,
              hypotheek- en assurantieadviseurs. Meer omzet, minder gedoe.
            </p>
            <div className="flex flex-col gap-3 text-sm text-white/60">
              <a href="tel:0853030039" className="flex items-center gap-2 hover:text-white transition-colors">
                <Phone className="h-4 w-4 text-[#00a28d]" />
                085-3030039
              </a>
              <a href="mailto:info@keyvue.app" className="flex items-center gap-2 hover:text-white transition-colors">
                <Mail className="h-4 w-4 text-[#00a28d]" />
                info@keyvue.app
              </a>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#00a28d] shrink-0" />
                Drechterwaard 102, 1824 DX Alkmaar
              </div>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold text-sm mb-4">{category}</h3>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/60 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-8 bg-white/10" />

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-white/40">
          <p>© {new Date().getFullYear()} KeyVue — een product van INVESL B.V.</p>
          <p>Gebouwd & gehost in Nederland 🇳🇱</p>
        </div>
      </div>
    </footer>
  );
}

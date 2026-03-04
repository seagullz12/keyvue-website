"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Phone, ChevronDown } from "lucide-react";

const navItems = [
  { label: "Functies", href: "/functies" },
  {
    label: "Oplossingen",
    href: "#",
    children: [
      { label: "Lead management", href: "/functies#leads" },
      { label: "Marketing Automation", href: "/functies#automation" },
      { label: "Rapportages & Analytics", href: "/functies#rapportages" },
      { label: "Realworks koppeling", href: "/functies#realworks" },
    ],
  },
  { label: "Add-ons", href: "/add-ons" },
  { label: "Prijzen", href: "/prijzen" },
  { label: "Over ons", href: "/over-ons" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#00a28d] flex items-center justify-center">
              <span className="text-white font-bold text-sm">KV</span>
            </div>
            <span className="font-bold text-xl text-foreground">KeyVue</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setDropdown(item.label)}
                  onMouseLeave={() => setDropdown(null)}
                >
                  <button className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-accent">
                    {item.label}
                    <ChevronDown className="h-3.5 w-3.5" />
                  </button>
                  {dropdown === item.label && (
                    <div className="absolute top-full left-0 mt-1 w-56 rounded-xl border bg-background shadow-lg p-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-accent"
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:0853030039"
              className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-[#00a28d]" />
              085-3030039
            </a>
            <Button variant="outline" size="sm" asChild>
              <Link href="/contact">Inloggen</Link>
            </Button>
            <Button size="sm" className="bg-[#00a28d] hover:bg-[#007d6e] text-white" asChild>
              <Link href="/demo">Plan een demo</Link>
            </Button>
          </div>

          {/* Mobile menu */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <div className="flex flex-col gap-1 mt-8">
                {navItems.map((item) => (
                  <div key={item.label}>
                    <Link
                      href={item.href}
                      className="block px-3 py-2.5 text-sm font-medium hover:bg-accent rounded-lg transition-colors"
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                    </Link>
                    {item.children?.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-6 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors"
                        onClick={() => setOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ))}
                <div className="mt-4 flex flex-col gap-2">
                  <Button variant="outline" className="w-full" asChild>
                    <Link href="/contact" onClick={() => setOpen(false)}>Inloggen</Link>
                  </Button>
                  <Button className="w-full bg-[#00a28d] hover:bg-[#007d6e] text-white" asChild>
                    <Link href="/demo" onClick={() => setOpen(false)}>Plan een demo</Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

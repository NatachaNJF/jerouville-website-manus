/*
Design: Minimalisme Organique Scandinave
- Navigation claire avec espacement généreux
- Typographie Fraunces pour le logo
- Transitions fluides au hover
*/

import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: "/", label: "Accueil" },
    { href: "/services", label: "Services" },
    { href: "/realisations", label: "Réalisations" },
    { href: "/performance-co2", label: "Performance CO2" },
    { href: "/devis", label: "Devis" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/">
            <a className="flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                <span className="text-primary-foreground font-heading font-semibold text-xl">J</span>
              </div>
              <div className="hidden sm:block">
                <div className="font-heading font-semibold text-xl text-foreground">Jérouville</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wide">Construction</div>
              </div>
            </a>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-2">
            {navItems.map((item) => {
              const isActive = location === item.href;
              return (
                <Link key={item.href} href={item.href}>
                  <a
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                      isActive
                        ? "bg-accent text-accent-foreground"
                        : "text-foreground/70 hover:text-foreground hover:bg-muted"
                    }`}
                  >
                    {item.label}
                  </a>
                </Link>
              );
            })}
          </nav>

          {/* CTA Button Desktop */}
          <div className="hidden lg:block">
            <Link href="/devis">
              <Button className="rounded-xl">Demander un devis</Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 rounded-xl hover:bg-muted transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="lg:hidden py-6 space-y-2 border-t border-border animate-in fade-in slide-in-from-top-2 duration-300">
            {navItems.map((item) => {
              const isActive = location === item.href;
              return (
                <Link key={item.href} href={item.href}>
                  <a
                    className={`block px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? "bg-accent text-accent-foreground"
                        : "text-foreground/70 hover:text-foreground hover:bg-muted"
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                </Link>
              );
            })}
            <div className="pt-4">
              <Link href="/devis">
                <Button className="w-full rounded-xl" onClick={() => setMobileMenuOpen(false)}>
                  Demander un devis
                </Button>
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}

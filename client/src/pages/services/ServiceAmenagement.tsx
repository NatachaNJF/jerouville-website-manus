/*
Design: Minimalisme Organique Scandinave
- Page détaillée d'un service
- Espace pour photo personnalisée
- Description complète et engageante
*/

import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, ArrowLeft, Building2 } from "lucide-react";

export default function ServiceAmenagement() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-12 md:py-16 bg-accent/30">
        <div className="container">
          <Link href="/services">
            <Button variant="ghost" className="mb-6">
              <ArrowLeft size={18} className="mr-2" />
              Retour aux services
            </Button>
          </Link>
          <div className="max-w-3xl">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
              <Building2 size={28} className="text-primary" />
            </div>
            <h1 className="font-heading text-3xl md:text-4xl font-semibold text-foreground mb-3">
              Aménagement pour particuliers
            </h1>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              Solutions d'aménagement résidentiel et de terrassement adaptées à vos besoins.
            </p>
          </div>
        </div>
      </section>

      {/* Image Section */}
      <section className="py-16 md:py-20">
        <div className="container">
          <img
            src="/particulier.jpg"
            alt="Aménagement pour particuliers"
            className="w-full rounded-3xl object-cover h-96 md:h-96"
          />
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 md:py-20">
        <div className="container max-w-3xl">
          <div className="space-y-12">
            {/* Description */}
            <div>
              <h2 className="font-heading text-2xl md:text-3xl font-semibold text-foreground mb-6">
                À propos de ce service
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Nous proposons des solutions complètes d'aménagement pour les particuliers, incluant le terrassement, la création d'allées, l'aménagement paysager et les travaux de drainage. Nos équipes travaillent en étroite collaboration avec vous pour réaliser vos projets selon vos souhaits et votre budget.
              </p>
            </div>

            {/* Services Details */}
            <div>
              <h2 className="font-heading text-2xl md:text-3xl font-semibold text-foreground mb-6">
                Nos compétences
              </h2>
              <ul className="space-y-4">
                <li className="flex gap-4">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                  <span className="text-lg text-muted-foreground">Terrassement et nivellement de terrain</span>
                </li>
                <li className="flex gap-4">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                  <span className="text-lg text-muted-foreground">Création d'allées et de chemins d'accès</span>
                </li>
                <li className="flex gap-4">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                  <span className="text-lg text-muted-foreground">Aménagement paysager et plantations</span>
                </li>
                <li className="flex gap-4">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                  <span className="text-lg text-muted-foreground">Travaux de drainage et d'évacuation d'eau</span>
                </li>
                <li className="flex gap-4">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                  <span className="text-lg text-muted-foreground">Devis personnalisés et réponse rapide</span>
                </li>
              </ul>
            </div>

            {/* CTA */}
            <div className="pt-8">
              <p className="text-lg text-muted-foreground mb-6">
                Vous avez un projet d'aménagement ? Contactez-nous directement pour discuter de vos besoins et obtenir un devis personnalisé.
              </p>
              <a href="https://jerouville.odoo.com/form-b2c" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="rounded-xl group">
                  Demander un devis
                  <ArrowRight size={18} className="ml-2 transition-transform group-hover:translate-x-1" />
                </Button>
              </a>
              <p className="text-sm text-muted-foreground mt-4">
                Nous vous répondrons au plus vite.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

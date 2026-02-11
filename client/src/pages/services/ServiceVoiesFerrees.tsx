/*
Design: Minimalisme Organique Scandinave
- Page détaillée d'un service
- Espace pour photo personnalisée
- Description complète et engageante
*/

import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, ArrowLeft, Train } from "lucide-react";

export default function ServiceVoiesFerrees() {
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
              <Train size={28} className="text-primary" />
            </div>
            <h1 className="font-heading text-3xl md:text-4xl font-semibold text-foreground mb-3">
              Construction et entretien de voies ferrées
            </h1>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              Travaux ferroviaires spécialisés conformes aux standards Infrabel avec équipements spécialisés et équipes qualifiées.
            </p>
          </div>
        </div>
      </section>

      {/* Image Section */}
      <section className="py-16 md:py-20">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <img
              src="/voies2.jpg"
              alt="Construction voies ferrées 1"
              className="w-full rounded-3xl object-cover h-80"
            />
            <img
              src="/voies3.jpg"
              alt="Construction voies ferrées 2"
              className="w-full rounded-3xl object-cover h-80"
            />
            <img
              src="/voies4.jpg"
              alt="Construction voies ferrées 3"
              className="w-full rounded-3xl object-cover h-80"
            />
            <img
              src="/voies5.jpg"
              alt="Construction voies ferrées 4"
              className="w-full rounded-3xl object-cover h-80"
            />
            <img
              src="/voies6.jpg"
              alt="Construction voies ferrées 5"
              className="w-full rounded-3xl object-cover h-80"
            />
            <img
              src="/posedevoie.jpg"
              alt="Pose de voie ferrée"
              className="w-full rounded-3xl object-cover h-80"
            />
          </div>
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
                Nous réalisons des travaux de construction et de maintenance de voies ferrées, incluant la pose de rails, de traverses et de ballast, en conformité avec les standards Infrabel. Notre expertise couvre les travaux de renouvellement, d'extension et de maintenance des infrastructures ferroviaires.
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
                  <span className="text-lg text-muted-foreground">Pose de rails et de traverses</span>
                </li>
                <li className="flex gap-4">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                  <span className="text-lg text-muted-foreground">Mise en place de ballast et de géotextile</span>
                </li>
                <li className="flex gap-4">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                  <span className="text-lg text-muted-foreground">Travaux de renouvellement de voies existantes</span>
                </li>
                <li className="flex gap-4">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                  <span className="text-lg text-muted-foreground">Maintenance préventive et corrective</span>
                </li>
                <li className="flex gap-4">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                  <span className="text-lg text-muted-foreground">Conformité aux standards Infrabel</span>
                </li>
              </ul>
            </div>

            {/* CTA */}
            <div className="pt-8">
              <Link href="/contact">
                <Button size="lg" className="rounded-xl group">
                  Nous contacter pour un projet
                  <ArrowRight size={18} className="ml-2 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

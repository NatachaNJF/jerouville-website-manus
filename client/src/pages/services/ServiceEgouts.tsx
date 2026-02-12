/*
Design: Minimalisme Organique Scandinave
- Page détaillée d'un service
- Espace pour photo personnalisée
- Description complète et engageante
*/

import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, ArrowLeft, Hammer } from "lucide-react";

export default function ServiceEgouts() {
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
              <Hammer size={28} className="text-primary" />
            </div>
            <h1 className="font-heading text-3xl md:text-4xl font-semibold text-foreground mb-3">
              Pose d'égouts et de collecteurs
            </h1>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              Installation professionnelle de systèmes d'évacuation et de collecte des eaux usées pour infrastructures publiques et privées.
            </p>
          </div>
        </div>
      </section>

      {/* Image Section */}
      <section className="py-16 md:py-20">
        <div className="container">
          <div className="bg-muted rounded-3xl h-96 md:h-96 flex items-center justify-center text-muted-foreground text-center p-8">
            <div>
              <p className="text-lg font-semibold mb-2">Espace pour votre photo</p>
              <p className="text-sm">Ajoutez une image de vos réalisations</p>
            </div>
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
                Nous maîtrisons l'installation de tuyauteries d'égout de tous diamètres, la mise en place de regards de visite, et la construction de systèmes de collecte conformes aux normes en vigueur. Notre expertise couvre les projets publics et privés, des petits collecteurs résidentiels aux grands systèmes d'assainissement collectif.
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
                  <span className="text-lg text-muted-foreground">Installation de tuyauteries d'égout de tous diamètres</span>
                </li>
                <li className="flex gap-4">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                  <span className="text-lg text-muted-foreground">Mise en place de regards de visite et de chambres d'inspection</span>
                </li>
                <li className="flex gap-4">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                  <span className="text-lg text-muted-foreground">Construction de systèmes de collecte conformes aux normes</span>
                </li>
                <li className="flex gap-4">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                  <span className="text-lg text-muted-foreground">Travaux d'assainissement collectif et individuel</span>
                </li>
                <li className="flex gap-4">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                  <span className="text-lg text-muted-foreground">Maintenance et réparation de réseaux d'égout existants</span>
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

import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

export default function Realisations() {
  return (
    <div className="min-h-screen">
      <section className="py-20 md:py-32 bg-accent/30">
        <div className="container">
          <h1 className="font-heading text-5xl md:text-6xl font-semibold text-foreground mb-6">
            Nos réalisations
          </h1>
          <p className="text-xl text-muted-foreground max-w-full whitespace-nowrap overflow-x-auto">
            Découvrez les projets que nous avons menés à bien pour nos clients publics et privés.
          </p>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12">
            {[1, 2, 3, 4].map((i) => (
              <Card key={i} className="rounded-3xl overflow-hidden hover:shadow-xl transition-shadow">
                <div className="aspect-video bg-muted" />
                <CardContent className="p-8">
                  <h3 className="font-heading text-2xl font-semibold mb-3">Projet {i}</h3>
                  <p className="text-muted-foreground mb-6">Description du projet de construction réalisé par Jérouville SA.</p>
                  <Button variant="outline" size="sm" className="rounded-lg">
                    En savoir plus
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Leaf, TrendingDown, TrendingUp, Target, Zap, Users } from "lucide-react";

export default function PerformanceCO2() {
  return (
    <div className="min-h-screen">
      <section className="py-12 md:py-16 bg-accent/30">
        <div className="container">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium mb-3">
              <Leaf size={16} />
              <span>Engagement environnemental</span>
            </div>
            <h1 className="font-heading text-3xl md:text-4xl font-semibold text-foreground mb-3">
              Notre échelle de performance CO2
            </h1>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-full whitespace-nowrap overflow-x-auto">
              Jérouville SA s'engage dans une démarche de réduction de son empreinte carbone.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              {
                icon: Leaf,
                title: "Réduction d'émissions",
                description: "Mise en place de mesures concrètes pour réduire nos émissions de CO2 dans nos opérations",
              },
              {
                icon: TrendingUp,
                title: "suivi et amélioration",
                description: "Suivi régulier de nos performances environnementales et amélioration continue",
              },
              {
                icon: Target,
                title: "Objectifs durables",
                description: "Engagement vers des objectifs de durabilité à long terme et responsabilité environnementale",
              },
            ].map((item, i) => (
              <Card key={i} className="rounded-3xl">
                <CardContent className="p-8">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                    <item.icon size={28} className="text-primary" />
                  </div>
                  <h3 className="font-heading text-2xl font-semibold mb-4">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="rounded-3xl bg-gradient-to-br from-primary/10 to-accent/20 border-primary/20 mb-16">
            <CardContent className="p-12 md:p-16">
              <h2 className="font-heading text-4xl font-semibold text-foreground mb-8">
                En cours d'obtention
              </h2>
              <div className="space-y-6 text-lg text-foreground leading-relaxed">
                <p>
                  Nous sommes actuellement en cours d'obtention de notre échelle de performance CO2. Cette certification témoigne de notre engagement concret pour réduire notre empreinte environnementale et contribuer à un avenir plus durable.
                </p>
                <p>
                  Cette démarche s'inscrit dans notre vision d'une entreprise de construction responsable, capable de concilier excellence technique et respect de l'environnement. Nous travaillons à identifier et mettre en place les actions nécessaires pour minimiser notre impact carbone.
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="font-heading text-4xl font-semibold text-foreground mb-8">
                Nos actions pour l'environnement
              </h2>
              <div className="space-y-6">
                {[
                  "Optimisation des trajets et réduction des consommations énergétiques",
                  "Utilisation de matériels et équipements plus efficaces",
                  "Gestion responsable des déchets de chantier",
                  "Formation de nos équipes aux bonnes pratiques environnementales",
                  "Partenariats avec des fournisseurs engagés dans la durabilité",
                ].map((action, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <Zap size={24} className="text-primary flex-shrink-0 mt-1" />
                    <p className="text-lg text-muted-foreground">{action}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-muted rounded-3xl p-12">
              <h3 className="font-heading text-2xl font-semibold text-foreground mb-8">
                Nos engagements
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Users size={20} className="text-primary flex-shrink-0 mt-1" />
                  <p className="text-muted-foreground">Impliquer toute notre équipe dans cette démarche</p>
                </div>
                <div className="flex items-start gap-3">
                  <Target size={20} className="text-primary flex-shrink-0 mt-1" />
                  <p className="text-muted-foreground">Fixer des objectifs mesurables et réalistes</p>
                </div>
                <div className="flex items-start gap-3">
                  <TrendingDown size={20} className="text-primary flex-shrink-0 mt-1" />
                  <p className="text-muted-foreground">Réduire progressivement notre empreinte carbone</p>
                </div>
                <div className="flex items-start gap-3">
                  <Leaf size={20} className="text-primary flex-shrink-0 mt-1" />
                  <p className="text-muted-foreground">Contribuer à la transition écologique</p>
                </div>
              </div>
            </div>
          </div>

          <Card className="rounded-3xl">
            <CardContent className="p-12 md:p-16 text-center">
              <h2 className="font-heading text-3xl font-semibold text-foreground mb-6">
                Questions sur notre performance CO2 ?
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
                Contactez-nous pour en savoir plus sur notre engagement environnemental et nos actions concrètes.
              </p>
              <Link href="/contact">
                <Button className="rounded-xl group">
                  Nous contacter
                  <ArrowRight size={18} className="ml-2 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}

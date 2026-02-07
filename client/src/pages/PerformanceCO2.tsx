import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Leaf, TrendingDown, Target } from "lucide-react";

export default function PerformanceCO2() {
  return (
    <div className="min-h-screen">
      <section className="py-20 md:py-32 bg-accent/30">
        <div className="container">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium mb-6">
              <Leaf size={16} />
              <span>Engagement environnemental</span>
            </div>
            <h1 className="font-heading text-5xl md:text-6xl font-semibold text-foreground mb-6">
              Notre échelle de performance CO2
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Jérouville SA s'engage dans une démarche de réduction de son empreinte carbone et obtient son échelle de performance CO2.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: Leaf,
                title: "Réduction d'émissions",
                description: "Mise en place de mesures concrètes pour réduire nos émissions de CO2",
              },
              {
                icon: TrendingDown,
                title: "Suivi et amélioration",
                description: "Suivi régulier de nos performances environnementales",
              },
              {
                icon: Target,
                title: "Objectifs durables",
                description: "Engagement vers des objectifs de durabilité à long terme",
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
              <h2 className="font-heading text-4xl font-semibold text-foreground mb-6">
                En cours d'obtention
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-2xl">
                Nous sommes actuellement en cours d'obtention de notre échelle de performance CO2. Cette certification témoigne de notre engagement concret pour réduire notre empreinte environnementale et contribuer à un avenir plus durable.
              </p>
              <p className="text-muted-foreground mb-8">
                Cette démarche s'inscrit dans notre vision d'une entreprise de construction responsable, capable de concilier excellence technique et respect de l'environnement.
              </p>
              <Link href="/contact">
                <Button className="rounded-xl group">
                  Nous contacter pour en savoir plus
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

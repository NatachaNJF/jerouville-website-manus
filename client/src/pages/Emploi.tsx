import { useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Briefcase, Users, Heart } from "lucide-react";

export default function Emploi() {
  // Redirection vers Odoo après 2 secondes (laisse le temps de voir la page)
  useEffect(() => {
    const timer = setTimeout(() => {
      // Remplacez cette URL par votre URL Odoo réelle
      window.location.href = "https://odoo.jerouville.be/jobs";
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen">
      <section className="py-20 md:py-32 bg-accent/30">
        <div className="container">
          <h1 className="font-heading text-5xl md:text-6xl font-semibold text-foreground mb-6">
            Rejoignez notre équipe
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Jérouville SA recrute des talents pour renforcer ses équipes. Découvrez nos offres d'emploi.
          </p>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: Briefcase,
                title: "Opportunités variées",
                description: "Postes en construction, management, administration et bien d'autres",
              },
              {
                icon: Users,
                title: "Équipe dynamique",
                description: "Rejoignez une équipe professionnelle et bienveillante en Wallonie",
              },
              {
                icon: Heart,
                title: "Engagement",
                description: "Nous valorisons la sécurité, la qualité et le développement personnel",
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

          <Card className="rounded-3xl bg-gradient-to-br from-primary/10 to-accent/20 border-primary/20">
            <CardContent className="p-12 md:p-16 text-center">
              <h2 className="font-heading text-4xl font-semibold text-foreground mb-6">
                Consultez nos offres d'emploi
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
                Vous serez redirigé vers notre portail de recrutement. Si la redirection ne fonctionne pas, cliquez sur le bouton ci-dessous.
              </p>
              <Button 
                size="lg" 
                className="rounded-xl"
                onClick={() => window.location.href = "https://odoo.jerouville.be/jobs"}
              >
                Voir les offres d'emploi
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}

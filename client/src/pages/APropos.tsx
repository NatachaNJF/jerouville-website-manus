import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Award, Users } from "lucide-react";

export default function APropos() {
  return (
    <div className="min-h-screen">
      <section className="py-20 md:py-32 bg-accent/30">
        <div className="container">
          <h1 className="font-heading text-5xl md:text-6xl font-semibold text-foreground mb-6">
            À propos de nous
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Jérouville SA, une entreprise de construction wallonne engagée dans l'excellence et la qualité depuis plusieurs décennies.
          </p>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
            <div>
              <h2 className="font-heading text-4xl font-semibold text-foreground mb-6">
                Notre histoire
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Depuis plusieurs décennies, Jérouville SA réalise des travaux publics et privés de qualité au cœur de la province du Luxembourg. Notre expertise couvre l'ensemble des infrastructures essentielles : égouts, canalisations, voiries, câbles et voies ferrées.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Basée à Libramont-Chevigny, notre entreprise travaille sur l'ensemble du territoire wallon, en mettant l'accent sur la qualité, la sécurité et le respect de l'environnement.
              </p>
            </div>
            <div className="bg-muted rounded-3xl p-12">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Users size={32} className="text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Équipes qualifiées</h3>
                    <p className="text-muted-foreground">Des professionnels expérimentés et formés aux dernières normes de sécurité</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Award size={32} className="text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Certifications</h3>
                    <p className="text-muted-foreground">ISO 9001 et VCA pour garantir la qualité et la sécurité</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle size={32} className="text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Expertise reconnue</h3>
                    <p className="text-muted-foreground">Travaux pour les plus grands clients publics et privés</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div className="mb-24">
            <h2 className="font-heading text-4xl font-semibold text-foreground mb-12">
              Nos certifications
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="rounded-3xl">
                <CardContent className="p-8">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                    <Award size={28} className="text-primary" />
                  </div>
                  <h3 className="font-heading text-2xl font-semibold mb-4">ISO 9001</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Certification de management de la qualité qui garantit nos processus, notre organisation et notre engagement envers l'excellence dans tous nos projets.
                  </p>
                </CardContent>
              </Card>
              <Card className="rounded-3xl">
                <CardContent className="p-8">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                    <Award size={28} className="text-primary" />
                  </div>
                  <h3 className="font-heading text-2xl font-semibold mb-4">VCA</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Certification de sécurité et de santé au travail qui démontre notre engagement pour la prévention des risques et la protection de nos équipes.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Engagement de la direction */}
          <div className="bg-gradient-to-br from-primary/10 to-accent/20 rounded-3xl p-12 md:p-16">
            <h2 className="font-heading text-4xl font-semibold text-foreground mb-8">
              Engagement de la direction
            </h2>
            <div className="space-y-6 text-lg text-foreground leading-relaxed">
              <p>
                La direction de Jérouville SA s'engage à maintenir et améliorer continuellement notre système de management de la qualité et de sécurité. Nous nous engageons à :
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle size={24} className="text-primary flex-shrink-0 mt-0.5" />
                  <span>Fournir les ressources nécessaires pour atteindre nos objectifs de qualité et de sécurité</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle size={24} className="text-primary flex-shrink-0 mt-0.5" />
                  <span>Former et sensibiliser nos équipes aux normes et aux bonnes pratiques</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle size={24} className="text-primary flex-shrink-0 mt-0.5" />
                  <span>Respecter la législation et les réglementations applicables</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle size={24} className="text-primary flex-shrink-0 mt-0.5" />
                  <span>Réduire notre empreinte environnementale et promouvoir la durabilité</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle size={24} className="text-primary flex-shrink-0 mt-0.5" />
                  <span>Écouter et répondre aux attentes de nos clients, collaborateurs et partenaires</span>
                </li>
              </ul>
              <p className="mt-8 font-semibold">
                Cet engagement est au cœur de notre stratégie et guide toutes nos décisions et actions.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

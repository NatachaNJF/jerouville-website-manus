import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Award, Users, Zap } from "lucide-react";

export default function APropos() {
  return (
    <div className="min-h-screen">
      <section className="py-12 md:py-16 bg-accent/30">
        <div className="container">
          <h1 className="font-heading text-3xl md:text-4xl font-semibold text-foreground mb-3">
            À propos de nous
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-full">
            Jérouville SA : une entreprise de construction wallonne engagée dans l'excellence depuis plusieurs décennies.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container">
          {/* Notre histoire */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="font-heading text-4xl font-semibold text-foreground mb-6">
                Notre histoire
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Depuis plusieurs décennies, Jérouville SA construit les infrastructures essentielles de la Wallonie. De notre base à Libramont, nous avons étendu nos opérations sur tout le territoire régional, travaillant pour les plus grandes communes, Infrabel, les distributeurs d'eau et d'électricité, et les entreprises privées.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Nous ne sommes pas simplement un prestataire : nous sommes des partenaires de long terme qui comprennent les défis uniques de chaque projet et les enjeux stratégiques de nos clients.
              </p>
            </div>
            <div className="bg-muted rounded-3xl p-12">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Zap size={32} className="text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Innovation constante</h3>
                    <p className="text-muted-foreground">Nous adoptons les meilleures techniques et équipements pour améliorer nos performances et réduire les délais.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Users size={32} className="text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Équipes de talent</h3>
                    <p className="text-muted-foreground">Des professionnels passionnés, formés continuellement aux normes les plus exigeantes et aux standards de sécurité.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle size={32} className="text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Fiabilité éprouvée</h3>
                    <p className="text-muted-foreground">Nos clients nous confient leurs projets les plus critiques parce que nous livrons toujours à la hauteur de leurs attentes.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Pourquoi nous choisir */}
          <div className="mb-16">
            <h2 className="font-heading text-3xl font-semibold text-foreground mb-8">
              Pourquoi nous choisir
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="rounded-3xl">
                <CardContent className="p-8">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                    <Award size={28} className="text-primary" />
                  </div>
                  <h3 className="font-heading text-2xl font-semibold mb-4">Certifications</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    ISO 9001 et VCA : nos certifications garantissent la qualité, la sécurité et la conformité réglementaire dans chaque projet.
                  </p>
                </CardContent>
              </Card>
              <Card className="rounded-3xl">
                <CardContent className="p-8">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                    <Zap size={28} className="text-primary" />
                  </div>
                  <h3 className="font-heading text-2xl font-semibold mb-4">Expertise spécialisée</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Nous maîtrisons tous les domaines des infrastructures : égouts, eau, gaz, électricité, voiries, ferroviaire et génie civil.
                  </p>
                </CardContent>
              </Card>
              <Card className="rounded-3xl">
                <CardContent className="p-8">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                    <Users size={28} className="text-primary" />
                  </div>
                  <h3 className="font-heading text-2xl font-semibold mb-4">Partenariat durable</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Nous écoutons, nous comprenons vos enjeux, et nous construisons des solutions adaptées à vos besoins à long terme.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Nos valeurs */}
          <div className="bg-gradient-to-br from-primary/10 to-accent/20 rounded-3xl p-12 md:p-16">
            <h2 className="font-heading text-4xl font-semibold text-foreground mb-8">
              Nos valeurs fondamentales
            </h2>
            <div className="space-y-6 text-lg text-foreground leading-relaxed">
              <p>
                Chez Jérouville SA, nous guidons chaque décision par quatre principes inébranlables :
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle size={24} className="text-primary flex-shrink-0 mt-0.5" />
                  <span><strong>Excellence</strong> : Nous ne nous contentons jamais de "bon" ; nous visons l'excellence dans chaque détail.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle size={24} className="text-primary flex-shrink-0 mt-0.5" />
                  <span><strong>Sécurité</strong> : La protection de nos équipes et du public est non-négociable. Zéro accident est notre objectif.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle size={24} className="text-primary flex-shrink-0 mt-0.5" />
                  <span><strong>Durabilité</strong> : Nous construisons pour les générations futures, en minimisant notre impact environnemental.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle size={24} className="text-primary flex-shrink-0 mt-0.5" />
                  <span><strong>Intégrité</strong> : Nous tenons nos engagements, nous communiquons avec transparence, et nous agissons avec honnêteté.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

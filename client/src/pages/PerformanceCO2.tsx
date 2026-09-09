/**
 * Page Performance CO₂ — fond clair, vert Jérouville, cartes arrondies et tableaux sobres.
 * Chaque choix renforce une lecture transparente et structurée de la démarche environnementale.
 */
import { useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, BarChart3, Leaf, Target, TrendingUp } from "lucide-react";

export default function PerformanceCO2() {
  // Renseigner une URL réelle ici lorsque les documents officiels seront disponibles.
  const certificateUrl = "";
  const officialPerformanceScaleUrl = "";

  useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousDescription = description?.content;

    document.title = "Performance CO₂ | Jérouville SA";
    if (description) {
      description.content =
        "Découvrez la politique énergie et CO₂ de Jérouville SA, son bilan carbone depuis 2023, ses progrès et son plan de transition climatique.";
    }

    return () => {
      document.title = previousTitle;
      if (description && previousDescription !== undefined) {
        description.content = previousDescription;
      }
    };
  }, []);

  return (
    <div className="min-h-screen">
      <section className="py-12 md:py-16 bg-accent/30">
        <div className="container">
          <div className="w-full">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium mb-3">
              <Leaf size={16} />
              <span>Engagement environnemental</span>
            </div>
            <h1 className="font-heading text-3xl md:text-4xl font-semibold text-foreground mb-3">
              Notre démarche Échelle de Performance CO₂
            </h1>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-full">
              Jérouville SA met en œuvre une démarche structurée de mesure et de réduction de son empreinte carbone. Notre certification à l’échelon 2 est en cours.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8 2xl:gap-12 mb-12">
            {[
              {
                icon: Leaf,
                title: "Réduction d’émissions",
                description: "Mise en place de mesures concrètes pour réduire nos émissions de CO₂ dans nos opérations.",
              },
              {
                icon: TrendingUp,
                title: "Suivi et amélioration",
                description: "Suivi régulier de notre bilan carbone, de nos progrès et de nos objectifs par scope.",
              },
              {
                icon: Target,
                title: "Objectifs durables",
                description: "Engagement vers des objectifs à moyen terme, adaptés aux réalités de nos activités.",
              },
            ].map((item, index) => (
              <Card key={index} className="rounded-3xl">
                <CardContent className="p-8">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                    <item.icon size={28} className="text-primary" />
                  </div>
                  <h2 className="font-heading text-2xl font-semibold mb-4">{item.title}</h2>
                  <p className="text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="rounded-3xl bg-gradient-to-br from-primary/10 to-accent/20 border-primary/20 mb-16">
            <CardContent className="p-8 md:p-12 lg:p-16">
              <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground mb-8">
                En cours d’obtention
              </h2>
              <div className="space-y-6 text-lg text-foreground leading-relaxed">
                <p>
                  Jérouville SA prépare sa certification à l’échelon 2 de l’Échelle de Performance CO₂, selon le Manuel 4.0. L’audit de certification est prévu durant la semaine du 14 septembre 2026.
                </p>
                <p>
                  Cette démarche couvre nos émissions directes et indirectes — scopes 1, 2 et 3 — ainsi que notre capacité à réduire notre empreinte carbone et à collaborer avec les acteurs de notre chaîne de valeur.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl bg-gradient-to-br from-accent/10 to-primary/5 border-accent/20 mb-16">
            <CardContent className="p-8 md:p-12 lg:p-16">
              <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground mb-8">
                Réduction d’émissions
              </h2>
              <div className="space-y-8 text-lg text-foreground leading-relaxed">
                <p>
                  Notre politique en matière d’énergie et de CO₂ est au cœur de notre stratégie d’entreprise. Elle repose sur quatre principes fondamentaux qui guident l’ensemble de nos actions et décisions.
                </p>

                <div className="space-y-6">
                  <div>
                    <h3 className="font-heading text-2xl font-semibold text-foreground mb-3">Mesurer</h3>
                    <p className="text-muted-foreground">
                      Mesurer constitue notre première priorité. Nous nous attachons à connaître précisément notre empreinte carbone pour identifier les postes d’émissions les plus importants. Cette connaissance approfondie nous permet d’orienter nos efforts là où ils auront le plus d’impact.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-heading text-2xl font-semibold text-foreground mb-3">Réduire</h3>
                    <p className="text-muted-foreground">
                      Réduire est notre engagement central. Nous mettons en œuvre des actions concrètes pour diminuer nos émissions de manière continue, en fixant des objectifs ambitieux mais réalistes, et en mobilisant l’ensemble de nos équipes autour de cet enjeu.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-heading text-2xl font-semibold text-foreground mb-3">Collaborer</h3>
                    <p className="text-muted-foreground">
                      Collaborer reflète notre conviction que la transition écologique est un effort collectif. Nous travaillons en partenariat avec nos fournisseurs, sous-traitants et clients pour amplifier notre impact et créer une dynamique positive dans l’ensemble de notre secteur.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-heading text-2xl font-semibold text-foreground mb-3">Communiquer</h3>
                    <p className="text-muted-foreground">
                      Communiquer traduit notre volonté de transparence totale. Nous nous engageons à partager nos objectifs, nos actions et nos résultats avec l’ensemble de nos parties prenantes, dans un esprit d’amélioration continue et de dialogue constructif.
                    </p>
                  </div>
                </div>

                <p className="font-semibold text-primary text-lg">
                  Notre objectif est de réduire l’impact carbone de nos principales activités à l’horizon 2031, par rapport à l’année de référence 2023. Nos objectifs et nos résultats sont suivis séparément par scope et, lorsque cela est pertinent, par activité principale, afin de tenir compte des différences entre les travaux de voirie et les travaux ferroviaires. Le scope 3 est pleinement intégré à cette démarche.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl mb-16">
            <CardContent className="p-6 sm:p-8 md:p-12 lg:p-16">
              <div className="flex items-start gap-3 mb-8">
                <BarChart3 size={32} className="text-primary flex-shrink-0 mt-1" />
                <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground">
                  Notre bilan carbone et nos progrès depuis 2023
                </h2>
              </div>

              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                L’année 2023 constitue l’année de référence de Jérouville. Notre bilan carbone couvre les scopes 1, 2 et 3 conformément au Greenhouse Gas Protocol. Les résultats 2025 permettent de mesurer les premières évolutions depuis cette année de référence.
              </p>

              <section aria-labelledby="evolution-2023-2025" className="mb-10">
                <h3 id="evolution-2023-2025" className="font-heading text-2xl md:text-3xl font-semibold text-foreground mb-5">
                  Évolution entre 2023 et 2025
                </h3>
                <p className="sm:hidden text-sm text-muted-foreground mb-3">Faites défiler le tableau horizontalement pour consulter toutes les colonnes.</p>
                <div className="overflow-x-auto pb-2 rounded-2xl border border-primary/15">
                  <table className="w-full min-w-[760px] text-base border-collapse">
                    <thead>
                      <tr className="border-b-2 border-primary/20 bg-primary/5">
                        <th scope="col" className="text-left py-4 px-4 font-semibold text-foreground">Indicateur</th>
                        <th scope="col" className="text-left py-4 px-4 font-semibold text-foreground">Référence 2023</th>
                        <th scope="col" className="text-left py-4 px-4 font-semibold text-foreground">Situation 2025</th>
                        <th scope="col" className="text-left py-4 px-4 font-semibold text-foreground">Évolution</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-primary/10 hover:bg-primary/5">
                        <th scope="row" className="text-left py-4 px-4 text-foreground font-medium">Scope 1</th>
                        <td className="py-4 px-4 text-foreground whitespace-nowrap">3 771 tCO₂e</td>
                        <td className="py-4 px-4 text-foreground whitespace-nowrap">3 114 tCO₂e</td>
                        <td className="py-4 px-4 text-primary font-semibold whitespace-nowrap">−17,4 %</td>
                      </tr>
                      <tr className="border-b border-primary/10 hover:bg-primary/5">
                        <th scope="row" className="text-left py-4 px-4 text-foreground font-medium">Scope 2</th>
                        <td className="py-4 px-4 text-foreground whitespace-nowrap">28 tCO₂e</td>
                        <td className="py-4 px-4 text-foreground whitespace-nowrap">41 tCO₂e</td>
                        <td className="py-4 px-4 text-foreground whitespace-nowrap">+46,4 %</td>
                      </tr>
                      <tr className="border-b border-primary/10 hover:bg-primary/5">
                        <th scope="row" className="text-left py-4 px-4 text-foreground font-medium">Scope 3</th>
                        <td className="py-4 px-4 text-foreground whitespace-nowrap">5 410 tCO₂e</td>
                        <td className="py-4 px-4 text-foreground whitespace-nowrap">7 876 tCO₂e</td>
                        <td className="py-4 px-4 text-foreground whitespace-nowrap">+45,6 %</td>
                      </tr>
                      <tr className="border-b border-primary/10 hover:bg-primary/5">
                        <th scope="row" className="text-left py-4 px-4 text-foreground font-medium">Émissions totales</th>
                        <td className="py-4 px-4 text-foreground whitespace-nowrap">9 209 tCO₂e</td>
                        <td className="py-4 px-4 text-foreground whitespace-nowrap">11 031 tCO₂e</td>
                        <td className="py-4 px-4 text-foreground whitespace-nowrap">+19,8 %</td>
                      </tr>
                      <tr className="bg-primary/10">
                        <th scope="row" className="text-left py-4 px-4 text-foreground font-semibold">Intensité carbone</th>
                        <td className="py-4 px-4 text-foreground whitespace-nowrap">0,324 tCO₂e/k€</td>
                        <td className="py-4 px-4 text-foreground whitespace-nowrap">0,283 tCO₂e/k€</td>
                        <td className="py-4 px-4 text-primary font-semibold whitespace-nowrap">−12,7 %</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <aside className="rounded-2xl bg-primary/10 border border-primary/15 p-6 md:p-8 text-lg text-foreground leading-relaxed space-y-5 mb-12">
                <p>
                  Entre 2023 et 2025, les émissions totales ont augmenté de 19,8 %, tandis que l’intensité carbone rapportée au chiffre d’affaires a diminué de 12,7 %. Ces deux évolutions doivent être interprétées en tenant compte de l’augmentation du volume d’activité et de la répartition entre les différents métiers de Jérouville.
                </p>
                <p>
                  Dans les travaux ferroviaires, Jérouville fournit généralement peu de matériaux. Dans les travaux de voirie, l’entreprise fournit davantage de matériaux, dont les émissions sont comptabilisées dans le scope 3. Une augmentation de la part des travaux de voirie peut donc faire augmenter le scope 3 et les émissions totales, sans nécessairement traduire une dégradation de la performance opérationnelle.
                </p>
                <p>
                  Pour cette raison, Jérouville suit également ses émissions séparément par scope et par activité principale.
                </p>
              </aside>

              <section aria-labelledby="objectifs-moyen-terme">
                <h3 id="objectifs-moyen-terme" className="font-heading text-2xl md:text-3xl font-semibold text-foreground mb-5">
                  Nos objectifs à moyen terme
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Le plan de transition climatique fixe des objectifs distincts par scope afin de permettre un suivi adapté aux réalités de nos activités. Le scope 2 peut augmenter de manière contrôlée en raison de l’électrification progressive des véhicules, engins et équipements.
                </p>
                <p className="sm:hidden text-sm text-muted-foreground mb-3">Faites défiler le tableau horizontalement pour consulter toutes les colonnes.</p>
                <div className="overflow-x-auto pb-2 rounded-2xl border border-primary/15">
                  <table className="w-full min-w-[720px] text-base border-collapse">
                    <thead>
                      <tr className="border-b-2 border-primary/20 bg-primary/5">
                        <th scope="col" className="text-left py-4 px-4 font-semibold text-foreground">Indicateur</th>
                        <th scope="col" className="text-left py-4 px-4 font-semibold text-foreground">Jalon 2028</th>
                        <th scope="col" className="text-left py-4 px-4 font-semibold text-foreground">Objectif 2031</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-primary/10 hover:bg-primary/5">
                        <th scope="row" className="text-left py-4 px-4 text-foreground font-medium">Scope 1</th>
                        <td className="py-4 px-4 text-foreground whitespace-nowrap">≤ 3 080 tCO₂e</td>
                        <td className="py-4 px-4 text-foreground whitespace-nowrap">≤ 3 045 tCO₂e</td>
                      </tr>
                      <tr className="border-b border-primary/10 hover:bg-primary/5">
                        <th scope="row" className="text-left py-4 px-4 text-foreground font-medium">Scope 2</th>
                        <td className="py-4 px-4 text-foreground whitespace-nowrap">≤ 65 tCO₂e</td>
                        <td className="py-4 px-4 text-foreground whitespace-nowrap">≤ 100 tCO₂e</td>
                      </tr>
                      <tr className="border-b border-primary/10 hover:bg-primary/5">
                        <th scope="row" className="text-left py-4 px-4 text-foreground font-medium">Scope 3</th>
                        <td className="py-4 px-4 text-foreground">≤ 7 482 tCO₂e, soit −5 % par rapport à 2025</td>
                        <td className="py-4 px-4 text-foreground">≤ 7 088 tCO₂e, soit −10 % par rapport à 2025</td>
                      </tr>
                      <tr className="bg-primary/10">
                        <th scope="row" className="text-left py-4 px-4 text-foreground font-semibold">Intensité carbone</th>
                        <td className="py-4 px-4 text-foreground">Maintien à ≤ 0,290 tCO₂e/k€</td>
                        <td className="py-4 px-4 text-foreground">Maintien à ≤ 0,290 tCO₂e/k€</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                  Le niveau d’intensité carbone mesuré en 2025 est déjà inférieur au seuil fixé pour 2031. Cette évolution doit toutefois être confirmée dans la durée et interprétée en fonction du volume et de la répartition des activités.
                </p>
              </section>
            </CardContent>
          </Card>

          <Card className="rounded-3xl mb-16">
            <CardContent className="p-8 md:p-12 lg:p-16">
              <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground mb-8">
                Notre plan de transition climatique et notre plan d’action
              </h2>
              <div className="space-y-8 text-lg text-foreground leading-relaxed">
                <p>
                  Notre plan de transition climatique définit l’orientation à moyen terme de Jérouville pour réduire l’impact énergétique et climatique de ses principales activités. Il est traduit en actions concrètes dans notre plan d’action. Les résultats sont suivis périodiquement et les actions sont adaptées en fonction de l’évolution de nos activités, des résultats obtenus et des solutions techniques disponibles.
                </p>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="bg-accent/10 rounded-2xl p-8">
                    <h3 className="font-heading text-2xl font-semibold text-foreground mb-6">Flotte et engins</h3>
                    <ul className="space-y-3 text-muted-foreground">
                      <li className="flex items-start gap-3"><span className="text-primary font-bold mt-1">•</span><span>Formation à l’éco-conduite</span></li>
                      <li className="flex items-start gap-3"><span className="text-primary font-bold mt-1">•</span><span>Suivi des consommations par véhicule</span></li>
                      <li className="flex items-start gap-3"><span className="text-primary font-bold mt-1">•</span><span>Renouvellement progressif de la flotte par des véhicules moins émetteurs et électriques lorsque leur usage le permet</span></li>
                    </ul>
                  </div>

                  <div className="bg-accent/10 rounded-2xl p-8">
                    <h3 className="font-heading text-2xl font-semibold text-foreground mb-6">Bâtiments et ateliers</h3>
                    <ul className="space-y-3 text-muted-foreground">
                      <li className="flex items-start gap-3"><span className="text-primary font-bold mt-1">•</span><span>Optimisation de la régulation du chauffage avec des vannes thermostatiques connectées</span></li>
                      <li className="flex items-start gap-3"><span className="text-primary font-bold mt-1">•</span><span>Remplacement progressif par éclairage LED</span></li>
                      <li className="flex items-start gap-3"><span className="text-primary font-bold mt-1">•</span><span>Installation et utilisation de batteries de stockage</span></li>
                    </ul>
                  </div>

                  <div className="bg-accent/10 rounded-2xl p-8">
                    <h3 className="font-heading text-2xl font-semibold text-foreground mb-6">Achats et scope 3</h3>
                    <ul className="space-y-3 text-muted-foreground">
                      <li className="flex items-start gap-3"><span className="text-primary font-bold mt-1">•</span><span>Analyse de notre chaîne de valeur</span></li>
                      <li className="flex items-start gap-3"><span className="text-primary font-bold mt-1">•</span><span>Dialogue avec nos fournisseurs stratégiques</span></li>
                      <li className="flex items-start gap-3"><span className="text-primary font-bold mt-1">•</span><span>Développement progressif de critères CO₂ dans nos achats</span></li>
                      <li className="flex items-start gap-3"><span className="text-primary font-bold mt-1">•</span><span>Recherche d’actions communes de réduction avec nos fournisseurs et partenaires</span></li>
                    </ul>
                  </div>

                  <div className="bg-accent/10 rounded-2xl p-8">
                    <h3 className="font-heading text-2xl font-semibold text-foreground mb-6">Sensibilisation</h3>
                    <ul className="space-y-3 text-muted-foreground">
                      <li className="flex items-start gap-3"><span className="text-primary font-bold mt-1">•</span><span>Communication interne régulière</span></li>
                      <li className="flex items-start gap-3"><span className="text-primary font-bold mt-1">•</span><span>Formation des équipes aux bonnes pratiques</span></li>
                      <li className="flex items-start gap-3"><span className="text-primary font-bold mt-1">•</span><span>Implication des collaborateurs dans la démarche</span></li>
                      <li className="flex items-start gap-3"><span className="text-primary font-bold mt-1">•</span><span>Partage des résultats et progrès dans différents groupes de travail</span></li>
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <section className="rounded-3xl bg-primary/5 border border-primary/15 p-8 md:p-12 mb-16">
            <h2 className="font-heading text-3xl font-semibold text-foreground mb-5">Certification et informations officielles</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Le certificat et le lien vers la page officielle de Jérouville sur le site de l’Échelle de Performance CO₂ seront publiés ici dès qu’ils seront disponibles.
            </p>
            {(certificateUrl || officialPerformanceScaleUrl) && (
              <div className="flex flex-wrap gap-4 mt-8">
                {certificateUrl && (
                  <Button asChild className="rounded-xl">
                    <a href={certificateUrl} target="_blank" rel="noreferrer">Consulter notre certificat</a>
                  </Button>
                )}
                {officialPerformanceScaleUrl && (
                  <Button asChild variant="outline" className="rounded-xl border-primary text-primary hover:bg-primary/10">
                    <a href={officialPerformanceScaleUrl} target="_blank" rel="noreferrer">Consulter notre page officielle sur l’Échelle de Performance CO₂</a>
                  </Button>
                )}
              </div>
            )}
          </section>

          <Card className="rounded-3xl">
            <CardContent className="p-8 md:p-12 lg:p-16 text-center">
              <h2 className="font-heading text-3xl font-semibold text-foreground mb-6">
                Questions sur notre performance CO₂ ?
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

import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Leaf, TrendingUp, Target, BarChart3, Trophy } from "lucide-react";

export default function PerformanceCO2() {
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
              Jérouville SA met en œuvre une démarche structurée de mesure et de réduction de son empreinte carbone. Nous avons obtenu la certification à l’échelon 2.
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
              <div className="flex items-center gap-4 mb-8">
                <Trophy size={44} className="text-amber-500 flex-shrink-0" aria-hidden="true" />
                <h2 className="font-heading text-4xl font-semibold text-foreground">
                  Obtention de la certification
                </h2>
              </div>
              <div className="space-y-6 text-lg text-foreground leading-relaxed">
                <p>
                  Jérouville SA a obtenu la certification à l’échelon 2 de l’Échelle de Performance CO₂, selon le Manuel 4.0 (certificat n° 107-CO2-0251/9102-01, délivré le 5 novembre 2026 par COPRO asbl, valable jusqu’au 5 novembre 2029).
                </p>
                <p>
                  Cette démarche couvre nos émissions directes et indirectes — scopes 1, 2 et 3 — ainsi que notre capacité à réduire notre empreinte carbone et à collaborer avec les acteurs de notre chaîne de valeur.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl mb-16">
            <CardContent className="p-12 md:p-16 text-center">
              <a href="/certificat-co2-echelon-2.pdf" target="_blank" rel="noopener noreferrer" className="block max-w-xl mx-auto mb-8">
                <img
                  src="/certificat-co2-page-1.jpg"
                  alt="Certificat sur l’Échelle de Performance CO₂ échelon 2 n° 107-CO2-0251/9102-01"
                  width={1241}
                  height={1754}
                  loading="lazy"
                  className="w-full h-auto rounded-2xl border border-primary/20 shadow-md"
                />
              </a>
              <a href="/certificat-co2-echelon-2.pdf" target="_blank" rel="noopener noreferrer">
                <Button className="rounded-xl">Consulter le certificat (PDF)</Button>
              </a>
              <p className="text-muted-foreground mt-6">
                La publication et la validité de ce certificat peuvent être vérifiées sur le site de{" "}
                <a href="https://www.skao.nl" target="_blank" rel="noopener noreferrer" className="underline">SKAO</a> ou de{" "}
                <a href="https://www.copro.eu" target="_blank" rel="noopener noreferrer" className="underline">COPRO</a>.
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-3xl bg-gradient-to-br from-accent/10 to-primary/5 border-accent/20 mb-16">
            <CardContent className="p-12 md:p-16">
              <h2 className="font-heading text-4xl font-semibold text-foreground mb-8">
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
                      Mesurer constitue notre première priorité. Nous nous attachons à connaître précisément notre empreinte carbone pour identifier les postes d'émissions les plus importants. Cette connaissance approfondie nous permet d'orienter nos efforts là où ils auront le plus d'impact.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-heading text-2xl font-semibold text-foreground mb-3">Réduire</h3>
                    <p className="text-muted-foreground">
                      Réduire est notre engagement central. Nous mettons en œuvre des actions concrètes pour diminuer nos émissions de manière continue, en fixant des objectifs ambitieux mais réalistes, et en mobilisant l'ensemble de nos équipes autour de cet enjeu.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-heading text-2xl font-semibold text-foreground mb-3">Collaborer</h3>
                    <p className="text-muted-foreground">
                      Collaborer reflète notre conviction que la transition écologique est un effort collectif. Nous travaillons en partenariat avec nos fournisseurs, sous-traitants et clients pour amplifier notre impact et créer une dynamique positive dans l'ensemble de notre secteur.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-heading text-2xl font-semibold text-foreground mb-3">Communiquer</h3>
                    <p className="text-muted-foreground">
                      Communiquer traduit notre volonté de transparence totale. Nous nous engageons à partager nos objectifs, nos actions et nos résultats avec l'ensemble de nos parties prenantes, dans un esprit d'amélioration continue et de dialogue constructif.
                    </p>
                  </div>
                </div>

                <p className="font-semibold text-primary text-lg">
                  Notre objectif est de réduire l’impact carbone de nos principales activités à l’horizon 2035, par rapport à l’année de référence 2025. Nos objectifs et nos résultats sont suivis séparément par scope et, lorsque cela est pertinent, par activité principale, afin de tenir compte des différences entre les travaux de voirie et les travaux ferroviaires. Le scope 3 est pleinement intégré à cette démarche.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl mb-16">
            <CardContent className="p-12 md:p-16">
              <div className="flex items-center gap-3 mb-8">
                <BarChart3 size={32} className="text-primary" />
                <h2 className="font-heading text-4xl font-semibold text-foreground">
                  Notre bilan carbone et nos progrès depuis 2023
                </h2>
              </div>
              
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                L’année 2025 constitue l’année de référence de Jérouville. Notre bilan carbone couvre les scopes 1, 2 et 3 conformément au Greenhouse Gas Protocol.
              </p>

              <div className="overflow-x-auto">
                <table className="w-full text-base">
                  <thead>
                    <tr className="border-b-2 border-primary/20">
                      {["Indicateur", "Quantité", "Situation 2023", "Référence 2025", "Jalon 2028", "Objectif 2035", "Évolution 2028 / 2035"].map((label, i) => (
                        <th key={label} scope="col" className={`py-4 px-4 font-semibold text-foreground ${i === 0 ? "text-left" : "text-right"}`}>{label}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["Émissions totales", "tCO₂e", "9 209", "11 024", "≤ 10 904", "≤ 10 693", "-1,1 % / -3,0 %"],
                      ["Scope 1", "tCO₂e", "3 771", "3 114", "≤ 2 958", "≤ 2 803", "-5 % / -10 %"],
                      ["Scope 2", "tCO₂e", "28", "34", "≤ 70", "≤ 100", "Plafond"],
                      ["Scope 3", "tCO₂e", "5 410", "7 876", "≤ 7 876", "≤ 7 790", "0 % / -1,1 %"],
                      ["Intensité carbone", "tCO₂e/k€", "0,324", "0,283", "≤ 0,255", "≤ 0,226", "-10 % / -20 %"],
                    ].map(([name, ...values]) => (
                      <tr key={name} className="border-b border-primary/10 hover:bg-primary/5">
                        <th scope="row" className="py-4 px-4 text-left font-medium text-foreground">{name}</th>
                        {values.map((value, i) => (
                          <td key={i} className="py-4 px-4 text-right text-foreground whitespace-nowrap">{value}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl mb-16">
            <CardContent className="p-12 md:p-16">
              <h2 className="font-heading text-4xl font-semibold text-foreground mb-8">
                Notre plan de transition climatique et notre plan d’action
              </h2>
              <div className="space-y-8 text-lg text-foreground leading-relaxed">
                <p>
                  Notre plan de transition climatique définit l’orientation à moyen terme de Jérouville pour réduire l’impact énergétique et climatique de ses principales activités. Il est traduit en actions concrètes dans notre plan d’action. Les résultats sont suivis périodiquement et les actions sont adaptées en fonction de l’évolution de nos activités, des résultats obtenus et des solutions techniques disponibles.
                </p>

                <div className="grid md:grid-cols-2 gap-8">
                  {/* Flotte et Engins */}
                  <div className="bg-accent/10 rounded-2xl p-8">
                    <div className="flex items-center gap-3 mb-6">
                      <span className="text-3xl">🚗</span>
                      <h3 className="font-heading text-2xl font-semibold text-foreground">Flotte et engins</h3>
                    </div>
                    <ul className="space-y-3 text-muted-foreground">
                      <li className="flex items-start gap-3">
                        <span className="text-primary font-bold mt-1">•</span>
                        <span>Formation à l’éco-conduite</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-primary font-bold mt-1">•</span>
                        <span>Suivi des consommations par véhicule</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-primary font-bold mt-1">•</span>
                        <span>Renouvellement progressif de la flotte par des véhicules moins émetteurs et électriques lorsque leur usage le permet</span>
                      </li>
                    </ul>
                  </div>

                  {/* Bâtiments et Ateliers */}
                  <div className="bg-accent/10 rounded-2xl p-8">
                    <div className="flex items-center gap-3 mb-6">
                      <span className="text-3xl">🏢</span>
                      <h3 className="font-heading text-2xl font-semibold text-foreground">Bâtiments et ateliers</h3>
                    </div>
                    <ul className="space-y-3 text-muted-foreground">
                      <li className="flex items-start gap-3">
                        <span className="text-primary font-bold mt-1">•</span>
                        <span>Optimisation de la régulation du chauffage avec des vannes thermostatiques connectées</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-primary font-bold mt-1">•</span>
                        <span>Remplacement progressif par éclairage LED</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-primary font-bold mt-1">•</span>
                        <span>Installation et utilisation de batteries de stockage</span>
                      </li>
                    </ul>
                  </div>

                  {/* Achats et Scope 3 */}
                  <div className="bg-accent/10 rounded-2xl p-8">
                    <div className="flex items-center gap-3 mb-6">
                      <span className="text-3xl">🤝</span>
                      <h3 className="font-heading text-2xl font-semibold text-foreground">Achats et scope 3</h3>
                    </div>
                    <ul className="space-y-3 text-muted-foreground">
                      <li className="flex items-start gap-3">
                        <span className="text-primary font-bold mt-1">•</span>
                        <span>Analyse de notre chaîne de valeur</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-primary font-bold mt-1">•</span>
                        <span>Dialogue avec nos fournisseurs stratégiques</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-primary font-bold mt-1">•</span>
                        <span>Développement progressif de critères CO₂ dans nos achats</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-primary font-bold mt-1">•</span>
                        <span>Recherche d’actions communes de réduction avec nos fournisseurs et partenaires</span>
                      </li>
                    </ul>
                  </div>

                  {/* Sensibilisation */}
                  <div className="bg-accent/10 rounded-2xl p-8">
                    <div className="flex items-center gap-3 mb-6">
                      <span className="text-3xl">👥</span>
                      <h3 className="font-heading text-2xl font-semibold text-foreground">Sensibilisation</h3>
                    </div>
                    <ul className="space-y-3 text-muted-foreground">
                      <li className="flex items-start gap-3">
                        <span className="text-primary font-bold mt-1">•</span>
                        <span>Communication interne régulière</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-primary font-bold mt-1">•</span>
                        <span>Formation des équipes aux bonnes pratiques</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-primary font-bold mt-1">•</span>
                        <span>Implication des collaborateurs dans la démarche</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-primary font-bold mt-1">•</span>
                        <span>Partage des résultats et progrès dans différents groupes de travail</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl">
            <CardContent className="p-12 md:p-16 text-center">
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

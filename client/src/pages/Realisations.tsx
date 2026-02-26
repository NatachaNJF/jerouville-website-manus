/*
Design: Minimalisme Organique Scandinave
- Page de réalisations avec projets réels
- Galerie par catégorie de service
- Liens vers les pages de services
*/

import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const RAILWAY_ICON_URL = "https://files.manuscdn.com/user_upload_by_module/session_file/310519663339733908/ArUvCIPjpQbvzcKH.png";
const SEWER_ICON_URL = "https://files.manuscdn.com/user_upload_by_module/session_file/310519663339733908/lVdhPfFwVKtsOuNq.png";

const categories = [
  {
    title: "Voies ferrées",
    description: "Travaux ferroviaires conformes aux standards Infrabel, incluant la pose de voies, le renouvellement de ballast et la maintenance de lignes.",
    link: "/services/voies-ferrees",
    images: [
      { src: "/posedevoie.jpg", alt: "Pose de voie ferrée par Jérouville" },
      { src: "/voies2.jpg", alt: "Travaux de voie ferrée" },
      { src: "/voies3.jpg", alt: "Chantier ferroviaire Jérouville" },
      { src: "/voies4.jpg", alt: "Maintenance de voie ferrée" },
    ],
  },
  {
    title: "Voiries",
    description: "Construction et entretien de voiries publiques et privées, incluant les fondations, le revêtement et les aménagements connexes.",
    link: "/services/voiries",
    images: [
      { src: "/eau.jpg", alt: "Travaux de voirie par Jérouville" },
    ],
  },
  {
    title: "Câbles et réseaux",
    description: "Installation de réseaux de télécommunication et d'alimentation électrique souterrains pour Ores, Orange et Proximus.",
    link: "/services/cables",
    images: [
      { src: "/impétrant.jpg", alt: "Pose de câbles et impétrants" },
    ],
  },
  {
    title: "Aménagement pour particuliers",
    description: "Solutions d'aménagement résidentiel, terrassement et égouttage pour les particuliers.",
    link: "/services/amenagement",
    images: [
      { src: "/particulier.jpg", alt: "Aménagement pour particuliers" },
    ],
  },
];

export default function Realisations() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-12 md:py-16 bg-accent/30">
        <div className="container">
          <h1 className="font-heading text-3xl md:text-4xl font-semibold text-foreground mb-3">
            Nos réalisations
          </h1>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-full">
            Découvrez une sélection de projets menés à bien par nos équipes pour des clients publics et privés en Wallonie.
          </p>
        </div>
      </section>

      {/* Categories */}
      {categories.map((cat, catIndex) => (
        <section key={catIndex} className={`py-16 md:py-20 ${catIndex % 2 === 1 ? "bg-accent/10" : ""}`}>
          <div className="container">
            <div className="mb-8">
              <h2 className="font-heading text-2xl md:text-3xl font-semibold text-foreground mb-3">
                {cat.title}
              </h2>
              <p className="text-muted-foreground leading-relaxed max-w-3xl">
                {cat.description}
              </p>
            </div>

            <div className={`grid gap-6 ${cat.images.length === 1 ? "grid-cols-1 max-w-2xl" : "md:grid-cols-2"}`}>
              {cat.images.map((img, imgIndex) => (
                <div key={imgIndex} className="rounded-2xl overflow-hidden">
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full object-cover h-64 md:h-80 hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link href={cat.link}>
                <Button variant="outline" className="rounded-xl group">
                  Voir le service {cat.title.toLowerCase()}
                  <ArrowRight size={18} className="ml-2 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      ))}

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-accent/30">
        <div className="container text-center">
          <h2 className="font-heading text-2xl md:text-3xl font-semibold text-foreground mb-4">
            Vous avez un projet similaire ?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
            Contactez-nous pour discuter de vos besoins. Notre équipe étudiera votre projet et vous proposera une solution adaptée.
          </p>
          <Link href="/contact">
            <Button size="lg" className="rounded-xl group">
              Nous contacter
              <ArrowRight size={18} className="ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

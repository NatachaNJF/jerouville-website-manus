/*
Design: Minimalisme Organique Scandinave
- Présentation détaillée des services
- Images et descriptions complètes
- Pas de demande de devis (travail par soumission)
*/

import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Hammer, Droplet, Train, Cable } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: Hammer,
      title: "Égouts et collecteurs",
      description:
        "Installation professionnelle de systèmes d'évacuation et de collecte des eaux usées pour infrastructures publiques et privées.",
      details:
        "Nous maîtrisons l'installation de tuyauteries d'égout de tous diamètres, la mise en place de regards de visite, et la construction de systèmes de collecte conformes aux normes en vigueur.",
      image:
        "https://private-us-east-1.manuscdn.com/sessionFile/ltJtUvczcY3Wqb4KhxLfLX/sandbox/A8if6xxriRTFSYChmwMH4x-img-1_1770473457000_na1fn_amVyb3V2aWxsZS1zZXdlci13b3JrLWNvcnJlY3RlZA.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbHRKdFV2Y3pjWTNXcWI0S2h4TGZMWC9zYW5kYm94L0E4aWY2eHhyaVJURlNZQ2htd01INHgtaW1nLTFfMTc3MDQ3MzQ1NzAwMF9uYTFmbl9hbVZ5YjNWMmFXeHNaUzF6WlhkbGNpMTNiM0pyTFdOdmNuSmxZM1JsWkEucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=RjQPAgiLgsbaOmJl3TqCIBI1EoIg5i6cClpGOw~rAkoumgfgKON7h3WA9SLwve3K1v2sE7QgnCC3smFuxFJ5PGNYnxTAq2hw-bZoHVgfNT9XDq1wBVfDyVh6J2icR5UB0A3pgqaetpE6ihrOd6cQSvZipWtv9SXvXTrvC7b~7MYXT9STR4ykr~yMVSeE5JTaO1Te8D4u52cA6dKyB5-OHPEyLshoDhow8aLe2knWFzu-IOACSwlSbHy7B7BTIfpAIgyinLZg1lewGhzXO2xcy~nW93pPHKkNO64UM7KyLAmTI0yo8jQkY2puoodZTgMWLy3JmDiEgiFKGLAIk9B04Q__",
    },
    {
      icon: Droplet,
      title: "Canalisations et distributions d'eau",
      description:
        "Pose et maintenance de réseaux de distribution d'eau potable avec expertise technique et respect des normes.",
      details:
        "Nos équipes interviennent sur l'installation de conduites d'eau, la mise en place de vannes de sectionnement, et la maintenance des réseaux de distribution d'eau potable.",
      image:
        "https://private-us-east-1.manuscdn.com/sessionFile/ltJtUvczcY3Wqb4KhxLfLX/sandbox/47e40Jym9jyiSwfCwKitGu-img-2_1770472999000_na1fn_amVyb3V2aWxsZS1zZXdlci13b3Jr.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbHRKdFV2Y3pjWTNXcWI0S2h4TGZMWC9zYW5kYm94LzQ3ZTQwSnltOWp5aVN3ZkN3S2l0R3UtaW1nLTJfMTc3MDQ3Mjk5OTAwMF9uYTFmbl9hbVZ5YjNWMmFXeHNaUzF6WlhkbGNpMTNiM0pyLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=qRntm-jsvyUCQbnNDowT2du1lfaRiPV7xLeNfnWwn4nLD9hOvFoj1cu6-oaNrb1f54VbtHXa5BAxQok29m4-i2~wCZRGpPaRj9WvQemMqGHvWKmKlybcSXqpOEog-muj-2ZT0pjINcqkfRveFE2N~LK7s1HfEnVsITsKXtGPLEEMZRz1FGZjg7Co2DK-gCquguTMTkQJA370SR2eidgNE62PdvqtDM4K8UblgneEOUnMYDlOJUH3OBH9zBymMv1cSjPl9OQJQaTsUod-5BCUxT39OnxcvJvCi0om0IP6NTRVLx5lFEdWh4cWVkD5CBx-tUqdgWf9qqqJQpKCS2~LVQ__",
    },
    {
      icon: Train,
      title: "Voies ferrées",
      description:
        "Construction et entretien d'infrastructures ferroviaires avec équipements spécialisés et équipes qualifiées.",
      details:
        "Nous réalisons des travaux de construction et de maintenance de voies ferrées, incluant la pose de rails, de traverses et de ballast, en conformité avec les standards Infrabel.",
      image:
        "https://private-us-east-1.manuscdn.com/sessionFile/ltJtUvczcY3Wqb4KhxLfLX/sandbox/A8if6xxriRTFSYChmwMH4x-img-2_1770473443000_na1fn_amVyb3V2aWxsZS1yYWlsd2F5LWNvcnJlY3RlZA.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbHRKdFV2Y3pjWTNXcWI0S2h4TGZMWC9zYW5kYm94L0E4aWY2eHhyaVJURlNZQ2htd01INHgtaW1nLTJfMTc3MDQ3MzQ0MzAwMF9uYTFmbl9hbVZ5YjNWMmFXeHNaUzF5WVdsc2QyRjVMV052Y25KbFkzUmxaQS5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=cUOOgxaHQ2Bj~hDKFtD1oMXWypXOpXMJ5W1Musvl1YVw93oXoUU~Pjsa1laY2qGH6PALYi4VqznVbLKAzFx-qqsD3k80YXaVrCY97RMw4Bp~VeXWv-KwjIh~xlS~1051dq3cWdtXRNFYVg0W16FmSaHve0Rmb7jZ7AY4wgQuvCRbHuiWWFHqArwnfSEoDI4W9uke9-wkIo4Z9DjMHP8SYaoIIh0tueNBpn3MlYtk4Td0HafhFOn1QebENk1FR9eImyKjp-HK2pglwDWhuonr0~~tPzkhgLPtrWiR7X1exKAlvPQU4G-MSljMPx8sSdxeSQwazOH13tZbuWjA38OZUA__",
    },
    {
      icon: Cable,
      title: "Câbles électriques et téléphoniques",
      description:
        "Installation de réseaux de télécommunication et d'alimentation électrique souterrains.",
      details:
        "Nos équipes maîtrisent l'installation de câbles électriques et de télécommunication en souterrain, incluant la pose de gaines de protection et la mise en place de chambres de tirage.",
      image:
        "https://private-us-east-1.manuscdn.com/sessionFile/ltJtUvczcY3Wqb4KhxLfLX/sandbox/47e40Jym9jyiSwfCwKitGu-img-3_1770473005000_na1fn_amVyb3V2aWxsZS1yb2FkLWNvbnN0cnVjdGlvbg.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbHRKdFV2Y3pjWTNXcWI0S2h4TGZMWC9zYW5kYm94LzQ3ZTQwSnltOWp5aVN3ZkN3S2l0R3UtaW1nLTNfMTc3MDQ3MzAwNTAwMF9uYTFmbl9hbVZ5YjNWMmFXeHNaUzF5YjJGa0xXTnZibk4wY25WamRHbHZiZy5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=QS5yxY3OzvoJ0HrlKMEKOcIOhVFYfbEO79ygzAEIY-j4sDVs02N0UuWBid3ow8aU5NPhRhWd0kyJy1c3mhoceoVJwZMhBbU0PJH~FWdtsfObdrhYqWgtS1qUDhA-6cwwErfwnJ0aPfK69lU6tf5tZRwDMfgJohzMB6wyUd~1hj6NeegIEyNLFrvjrj5j8phoXdL20bfvgF~qnyS1V84Dm4D8Lza7iGM~~HNsQNXGzOVc-rguGppJGCNm4EkEqlM90La5lUzl3U865Tl1F9cjTO3h4WmPFfrcwHU0coW4KDyeoAmqF-wHJMB1antcxnxaceouCa4U1hsHe8OnWXj9uw__",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-12 md:py-16 bg-accent/30">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="font-heading text-3xl md:text-4xl font-semibold text-foreground mb-3">
              Nos services
            </h1>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              Une expertise complète dans tous les domaines des travaux d'infrastructure publics et privés.
            </p>
          </div>
        </div>
      </section>

      {/* Services Details */}
      <section className="py-16 md:py-20">
        <div className="container">
          <div className="space-y-16">
            {services.map((service, index) => (
              <div
                key={index}
                className="grid md:grid-cols-2 gap-12 items-center animate-in fade-in slide-in-from-bottom-4"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {index % 2 === 0 ? (
                  <>
                    <div>
                      <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                        <service.icon size={28} className="text-primary" />
                      </div>
                      <h2 className="font-heading text-4xl font-semibold text-foreground mb-6">
                        {service.title}
                      </h2>
                      <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                        {service.details}
                      </p>
                      <Link href="/contact">
                        <Button className="rounded-xl group">
                          Nous contacter
                          <ArrowRight size={18} className="ml-2 transition-transform group-hover:translate-x-1" />
                        </Button>
                      </Link>
                    </div>
                    <div>
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full rounded-3xl shadow-xl object-cover h-96"
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full rounded-3xl shadow-xl object-cover h-96"
                      />
                    </div>
                    <div>
                      <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                        <service.icon size={28} className="text-primary" />
                      </div>
                      <h2 className="font-heading text-4xl font-semibold text-foreground mb-6">
                        {service.title}
                      </h2>
                      <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                        {service.details}
                      </p>
                      <Link href="/contact">
                        <Button className="rounded-xl group">
                          Nous contacter
                          <ArrowRight size={18} className="ml-2 transition-transform group-hover:translate-x-1" />
                        </Button>
                      </Link>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 bg-accent/30">
        <div className="container">
          <Card className="rounded-3xl bg-gradient-to-br from-primary/10 to-accent/20 border-primary/20">
            <CardContent className="p-12 md:p-16 text-center">
              <h2 className="font-heading text-4xl md:text-5xl font-semibold text-foreground mb-6">
                Vous avez un projet ?
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
                Contactez-nous pour discuter de vos besoins. Notre équipe étudiera votre projet et vous proposera une solution adaptée.
              </p>
              <Link href="/contact">
                <Button size="lg" className="rounded-xl group">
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

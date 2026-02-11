/*
Design: Minimalisme Organique Scandinave
- Présentation récapitulative de tous les services
- Liens vers pages détaillées individuelles
- Pas de demande de devis (travail par soumission)
*/

import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: "https://private-us-east-1.manuscdn.com/sessionFile/ltJtUvczcY3Wqb4KhxLfLX/sandbox/L7Z9ncPHCHFnwanaqmVlz7-img-1_1770838547000_na1fn_aWNvbi1lZ291dHM.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbHRKdFV2Y3pjWTNXcWI0S2h4TGZMWC9zYW5kYm94L0w3WjluY1BIQ0hGbndhbmFxbVZsejctaW1nLTFfMTc3MDgzODU0NzAwMF9uYTFmbl9hV052YmkxbFoyOTFkSE0ucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=p~QcZcLvfqn1us8SAesMCwqcm-byAJC1yXNKbzqP7yIe~ns5PK-RngfHBWl7YunmsDY4X4VuKZehw1nKmEQUEsE7BJHx6LBCZtywl6ZBzNvgoI5~Jz1EcBNOcw~0j9x5yHxiMZZMjsvssu4sp-Pk9vIH2W~oFXUg22Y4kxXzrmThWv-x-sQhkJqeCqMxy5FBBQ4tsUbfk0GlLG-HIm-g-B6drXJnElncJk2ccvHGJZwxnl5jSWSKhqgDffOgQ1zMqEADVx8Gv0F-yTN3cyH8aWss9eFtzXtk1Ci-ZU5oxIpCKM0-qStkyugaU7XK9Cl9nSbjfEEPsA0VU60yzUvztA__",
      title: "Pose d'égouts et de collecteurs",
      description: "Installation professionnelle de systèmes d'évacuation et de collecte des eaux usées.",
      link: "/services/egouts",
    },
    {
      icon: "https://private-us-east-1.manuscdn.com/sessionFile/ltJtUvczcY3Wqb4KhxLfLX/sandbox/L7Z9ncPHCHFnwanaqmVlz7-img-4_1770838551000_na1fn_aWNvbi1jYW5hbGlzYXRpb25z.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbHRKdFV2Y3pjWTNXcWI0S2h4TGZMWC9zYW5kYm94L0w3WjluY1BIQ0hGbndhbmFxbVZsejctaW1nLTRfMTc3MDgzODU1MTAwMF9uYTFmbl9hV052YmkxallXNWhiR2x6WVhScGIyNXoucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=XRjW4QmJdq7KV2esoTAROfK7ECcsWRM-C1py9kHBjLQWZT-3ll9xMpXIZ~XkOgnqrqZelAgKVHi444Z3Op5t07NdaZTjMsAfjFRXPukcuy9IU~A8dU68OwgeiGaIvaDidFhYDrFCOiW9Zx7-p6F0b4amF-yakx~atGp6-eWUZHgNiSpraGsVLWXdJLY9uK9zASCQolDkjDLveOCJsrjGQPI-K9Gn2L~oa9kK6YVGLPTuZZEW70uiopgr6UEhxmzH6IZOCxKo3Iyokoic0XwP-3ehEzXLRcY9MA8jVPiM1pygFtlVFDpAhYM~QpP7vQKL~WyupqnoQysnBdLM8u2aew__",
      title: "Pose de canalisations de gaz et d'eau",
      description: "Mise en place de réseaux de distribution d'eau potable et de gaz.",
      link: "/services/canalisations",
    },
    {
      icon: "https://private-us-east-1.manuscdn.com/sessionFile/ltJtUvczcY3Wqb4KhxLfLX/sandbox/L7Z9ncPHCHFnwanaqmVlz7-img-3_1770838548000_na1fn_aWNvbi1jYWJsZXM.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbHRKdFV2Y3pjWTNXcWI0S2h4TGZMWC9zYW5kYm94L0w3WjluY1BIQ0hGbndhbmFxbVZsejctaW1nLTNfMTc3MDgzODU0ODAwMF9uYTFmbl9hV052YmkxallXSnNaWE0ucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=eqRMXcCwj7kWAj6dOmlA5VjCY9omixBkayMuI6DibWsECphZ4jaJfx2mVBfzhHU9cxXnkEaD1FJ1dfuDUWH6xK7WcUlrMlMOKiU0CLE~QXxfZtd8XkgmIVPP9UsKqPINM0ghesYKGXPUQkE~yLp3Xjbo6aqaSoNPMBHJ8tLj8UoXov~PcpPdsQakvTZHMCmHHwnbuu1FcNU~Z3yVULO3n3QCcEGqCuEJL8rx4U2Ff~-M88JVnw95n~m~-lN9-ugyDKoqGBU3Fe3n7wX5Lh9YfZ9gRa2suhLB6QzvNgyZZF~xmzLUz85YLRUmn~stnfQ3Z7S1VnKbEY35r~KWXbSRDw__",
      title: "Pose de câbles téléphoniques et électriques",
      description: "Installation de réseaux de télécommunication et d'alimentation électrique.",
      link: "/services/cables",
    },
    {
      icon: "https://private-us-east-1.manuscdn.com/sessionFile/ltJtUvczcY3Wqb4KhxLfLX/sandbox/L7Z9ncPHCHFnwanaqmVlz7-img-5_1770838553000_na1fn_aWNvbi12b2lyaWVz.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbHRKdFV2Y3pjWTNXcWI0S2h4TGZMWC9zYW5kYm94L0w3WjluY1BIQ0hGbndhbmFxbVZsejctaW1nLTVfMTc3MDgzODU1MzAwMF9uYTFmbl9hV052YmkxMmIybHlhV1Z6LnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=UcOBJVK7KqFK8gM0serIXOKgqN7U0VUfCr~EwACJ~Ukm58VJeQ2eoBWMrIjfb3OKp3Qk-6oItKEjKUx41A1Sn6oUJzkPxrmsNHzWxhOphnnQxEGmTdqPcrQSIvhQAC8RIE38U1B7O2psWts1w3dTLk-R~InhdgNUTARIAmr76CyCSvgTzE-JIMkUvrmY6C2I9Uw0NOhmM-dCm2s52W5xo02mjsQskCHm9Jx57DremPcPDUFeiJbGminqip36b3Zcmgwhvbi5l~CKl7D00285Dvp60nDNom5wa6YVZKUivSyFf1p0hSnaYtkjij9h3JDtGXUqq4b40IEwiR-Ki4ROgg__",
      title: "Construction et entretien de voirie",
      description: "Construction et maintenance de voiries publiques et privées.",
      link: "/services/voiries",
    },
    {
      icon: "https://private-us-east-1.manuscdn.com/sessionFile/ltJtUvczcY3Wqb4KhxLfLX/sandbox/L7Z9ncPHCHFnwanaqmVlz7-img-2_1770838554000_na1fn_aWNvbi12b2llcy1mZXJyZWVz.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbHRKdFV2Y3pjWTNXcWI0S2h4TGZMWC9zYW5kYm94L0w3WjluY1BIQ0hGbndhbmFxbVZsejctaW1nLTJfMTc3MDgzODU1NDAwMF9uYTFmbl9hV052YmkxMmIybGxjeTFtWlhKeVpXVnoucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=hfA23XUTFBKLKy~HEdoIUMbHPSGIVvS6OusXDs~UE3l5h1Od7zBbgqxncJBr0Qt9b-N6FASiRaiAxZQMkYKAGZESg7wWfXf7LBlbHOCG~3UCPyOjB~nHe-ku5Qde57hiFDanIbWMq0hkttRKHZdvKHKheMRU2tMMv9l0W4hwHCAt24kxJdeXuDXHCUDiIap8FNe7lAyOFf3rhGAuzgZyxw6Mo~vWcwfPiEy0OTSErgCErFvqhJSgMuM6J6LMC2tfN7f~r1QyWKoKVfhNOoHQsoLWE3Bt~bbbfQfQ61qm1gv6eQWnSR5YQdwyd9MVjXrOpbQLi5-sZW5Rj5QZrp6~0w__",
      title: "Construction et entretien de voies ferrées",
      description: "Travaux ferroviaires conformes aux standards Infrabel.",
      link: "/services/voies-ferrees",
    },
    {
      icon: "https://private-us-east-1.manuscdn.com/sessionFile/ltJtUvczcY3Wqb4KhxLfLX/sandbox/Ula5TNlKkxla6egKheLkR0-img-1_1770838604000_na1fn_aWNvbi1hbWVuYWdlbWVudA.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbHRKdFV2Y3pjWTNXcWI0S2h4TGZMWC9zYW5kYm94L1VsYTVUTmxLa3hsYTZlZ0toZUxrUjAtaW1nLTFfMTc3MDgzODYwNDAwMF9uYTFmbl9hV052YmkxaGJXVnVZV2RsYldWdWRBLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=I2fCk5QW6CN6e1Ocq1JUZfSyVzkWi2KokE7YDN3lVPiH3SlKUADIRxpHTGP3aw2kVCLWZCUjfYzc1PkMWeEmgUMEIhVnvjVyM1jXCX6OzG-WCFo0MucPLzi2u0ZRbCP-guyfiqSbXdb7a0ZwM7qE2vn-xzDOsHR1UhmqkLrmOVRD68BrhAi6XRqIuTsWiLZ1uRx7vw3iOBNaTeEKhllsHnmtmZjFLcjpISNT9NncY9Hvh51ZafYaC1CEhGxHfpVRSQfwtJzv~M2x009gte0IHjF4m5on9S0mabtj0oQvSwoEz8cLxqHefbf~w~iikmE-9gU9l30w4eQaWxo1hbCk5A__",
      title: "Aménagement pour particuliers",
      description: "Solutions d'aménagement résidentiel et de terrassement.",
      link: "/services/amenagement",
    },
    {
      icon: "https://private-us-east-1.manuscdn.com/sessionFile/ltJtUvczcY3Wqb4KhxLfLX/sandbox/Ula5TNlKkxla6egKheLkR0-img-2_1770838602000_na1fn_aWNvbi1nZW5pZS1jaXZpbA.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbHRKdFV2Y3pjWTNXcWI0S2h4TGZMWC9zYW5kYm94L1VsYTVUTmxLa3hsYTZlZ0toZUxrUjAtaW1nLTJfMTc3MDgzODYwMjAwMF9uYTFmbl9hV052YmkxblpXNXBaUzFqYVhacGJBLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=FQ2WE2b80u5exQ2HCb9XE1zpff4mUicS55Vda-x6cN6yFVjlK9vWEyh92q7gk4fWu~nIpTfMG5bBxLtB0pPqr5Do7UY~SNejHDdqb47Aya6ospPCp5auO9dPQIMYJjs2DZpmkdymobCTs-ULrbEYp53TdnhaR3jRVlDcSHEqzPbr8fxBlW0yQpAjg0ac2RPPKssPNHAvMyopHEdoA2UNqgxakH6orOEAKMlix~ASJBy1081H-8CixHLHAoYpNf8uwO6eA882flBrFjX2KCfVTcD~HYhy7Uds-fNV2EMrVz~OvbbIN8EY3Wph2U~XNWs1tCeaS4cROt7o0U8IUJG32w__",
      title: "Génie civil et ouvrages d'art",
      description: "Réalisation d'ouvrages d'art et de structures complexes.",
      link: "/services/genie-civil",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center bg-accent/30">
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

      {/* Services Grid */}
      <section className="py-16 md:py-20">
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Link key={index} href={service.link}>
                <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer animate-in fade-in slide-in-from-bottom-4" style={{ animationDelay: `${index * 100}ms` }}>
                  <CardContent className="p-8">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                      <img src={service.icon} alt={service.title} className="w-8 h-8" />
                    </div>
                    <h3 className="font-heading text-xl font-semibold text-foreground mb-3">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {service.description}
                    </p>
                    <div className="flex items-center text-primary font-semibold group">
                      En savoir plus
                      <ArrowRight size={18} className="ml-2 transition-transform group-hover:translate-x-1" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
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

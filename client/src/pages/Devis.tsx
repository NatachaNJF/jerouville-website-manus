import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { AlertCircle } from "lucide-react";

export default function Devis() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    type: "particulier",
    service: "",
    description: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Redirect to Google Form with prefilled data
    const googleFormUrl = "https://docs.google.com/forms/d/e/1FAIpQLScJph48X8nnFD6y2cbCuh_cNXttOnk-yTXV1NLMZ-TGDGVQ2g/viewform";
    window.open(googleFormUrl, "_blank");
  };

  return (
    <div className="min-h-screen">
      <section className="py-12 md:py-16 bg-accent/30">
        <div className="container">
          <h1 className="font-heading text-3xl md:text-4xl font-semibold text-foreground mb-3">
            Demander un devis
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl">
            Remplissez ce formulaire pour nous décrire votre projet de terrassement ou d'aménagement. Notre équipe vous répondra dans les meilleurs délais.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container max-w-2xl">
          <div className="mb-8 p-4 rounded-xl bg-primary/10 border border-primary/20 flex gap-3">
            <AlertCircle size={20} className="text-primary flex-shrink-0 mt-0.5" />
            <p className="text-sm text-foreground">
              Ce formulaire est destiné aux demandes de devis pour <strong>terrassement et aménagement</strong> (particuliers et B2B). Pour les travaux d'infrastructure publique, veuillez nous contacter directement.
            </p>
          </div>

          <Card className="rounded-3xl">
            <CardHeader className="p-8 md:p-12">
              <CardTitle className="font-heading text-3xl">Formulaire de devis</CardTitle>
              <CardDescription>Tous les champs marqués d'un * sont obligatoires</CardDescription>
            </CardHeader>
            <CardContent className="p-8 md:p-12 pt-0">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Type de client *</label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 rounded-xl border border-border bg-background text-foreground"
                  >
                    <option value="particulier">Particulier</option>
                    <option value="b2b">Entreprise (B2B)</option>
                  </select>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Nom *</label>
                    <Input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="rounded-xl"
                      placeholder="Votre nom"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email *</label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="rounded-xl"
                      placeholder="votre@email.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Téléphone *</label>
                    <Input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="rounded-xl"
                      placeholder="+32 6XX XX XX XX"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Entreprise (si B2B)</label>
                    <Input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="rounded-xl"
                      placeholder="Nom de votre entreprise"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Type de travaux *</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 rounded-xl border border-border bg-background text-foreground"
                  >
                    <option value="">Sélectionnez un type de travaux</option>
                    <option value="terrassement">Terrassement</option>
                    <option value="amenagement">Aménagement extérieur</option>
                    <option value="drainage">Drainage et évacuation</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Description du projet *</label>
                  <Textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    required
                    className="rounded-xl min-h-32"
                    placeholder="Décrivez votre projet en détail (localisation, surface, type de travaux, délais, etc.)"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full rounded-xl">
                  Envoyer ma demande de devis
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="mt-12 p-8 rounded-3xl bg-muted">
            <h3 className="font-heading text-2xl font-semibold mb-4">Vous préférez nous contacter directement ?</h3>
            <p className="text-muted-foreground mb-6">
              Notre équipe est à votre disposition pour répondre à vos questions et discuter de votre projet.
            </p>
            <div className="space-y-3">
              <p>
                <strong>Téléphone :</strong>{" "}
                <a href="tel:+3261230340" className="text-primary hover:underline">
                  +32 61 23 03 40
                </a>
              </p>
              <p>
                <strong>Email :</strong>{" "}
                <a href="mailto:entreprise.jerouville@jerouville.be" className="text-primary hover:underline">
                  entreprise.jerouville@jerouville.be
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

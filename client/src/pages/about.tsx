import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Users, Shield, Clock, MapPin, Award, Heart, Target, Lightbulb } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-gradient text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">
              Über Pflasterbau Tettnang
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Seit 2007 sind wir Ihr vertrauensvoller Partner für Pflasterbau und Natursteinarbeiten 
              in der Bodenseeregion. Qualität, Zuverlässigkeit und Kundenzufriedenheit stehen bei uns an erster Stelle.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Unsere Geschichte</h2>
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Die Pflasterbau, Liefern & Verlegen GmbH & Co. KG wurde 2007 mit dem Ziel gegründet, 
                  professionelle Pflasterarbeiten und Natursteinverlegung in höchster Qualität anzubieten. 
                  Was als kleines Familienunternehmen begann, hat sich zu einem der führenden Fachbetriebe 
                  in der Bodenseeregion entwickelt.
                </p>
                <p>
                  Unter der Führung von Geschäftsführer Xhevxhet Ajeti haben wir über die Jahre 
                  mehr als 500 Projekte erfolgreich realisiert und dabei stets unsere Werte von 
                  Qualität, Zuverlässigkeit und Kundennähe bewahrt.
                </p>
                <p>
                  Heute beschäftigen wir ein Team von erfahrenen Fachkräften und setzen modernste 
                  Technik ein, um unseren Kunden die bestmöglichen Ergebnisse zu liefern.
                </p>
              </div>
            </div>
            
            <div className="space-y-6">
              <img 
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
                alt="Unser Team bei der Arbeit" 
                className="rounded-xl shadow-lg w-full h-auto" 
              />
              
              <div className="grid grid-cols-2 gap-4">
                <Card className="text-center p-4">
                  <CardContent className="p-0">
                    <div className="text-3xl font-bold text-primary mb-1">2007</div>
                    <div className="text-sm text-muted-foreground">Gründungsjahr</div>
                  </CardContent>
                </Card>
                <Card className="text-center p-4">
                  <CardContent className="p-0">
                    <div className="text-3xl font-bold text-accent mb-1">500+</div>
                    <div className="text-sm text-muted-foreground">Projekte</div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Unsere Werte</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Diese Prinzipien leiten uns bei jedem Projekt und in jeder Kundenbeziehung
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Shield,
                title: "Qualität",
                description: "Höchste Standards bei Material und Ausführung"
              },
              {
                icon: Heart,
                title: "Leidenschaft",
                description: "Mit Begeisterung bei jedem einzelnen Projekt"
              },
              {
                icon: Target,
                title: "Zuverlässigkeit",
                description: "Termintreue und verlässliche Zusammenarbeit"
              },
              {
                icon: Lightbulb,
                title: "Innovation",
                description: "Moderne Techniken und kreative Lösungen"
              }
            ].map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={value.title} className="text-center p-6 hover:shadow-lg transition-shadow">
                  <CardContent className="p-0">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="text-primary text-2xl" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Unser Team</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Erfahrene Fachkräfte mit Leidenschaft für handwerkliche Perfektion
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h3 className="text-2xl font-semibold mb-6">Qualifikation und Erfahrung</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <Users className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Erfahrene Fachkräfte</h4>
                    <p className="text-muted-foreground">
                      Unser Team besteht aus ausgebildeten Straßenbauern und Pflasterern 
                      mit jahrelanger Berufserfahrung.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <Award className="text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Kontinuliche Weiterbildung</h4>
                    <p className="text-muted-foreground">
                      Regelmäßige Schulungen zu neuen Techniken und Materialien 
                      halten unser Wissen auf dem neuesten Stand.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <Shield className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Sicherheit und Qualität</h4>
                    <p className="text-muted-foreground">
                      Höchste Sicherheitsstandards und Qualitätskontrollen 
                      bei jedem Arbeitsschritt.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <img 
                src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
                alt="Unser Team bei der Arbeit" 
                className="rounded-xl shadow-lg w-full h-auto" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Company Details */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Unternehmensdaten</h2>
            <p className="text-xl text-muted-foreground">
              Transparenz und Vertrauen durch offene Kommunikation
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8">
              <CardContent className="p-0">
                <h3 className="text-2xl font-semibold mb-6">Kontaktdaten</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <MapPin className="text-primary flex-shrink-0" />
                    <div>
                      <p className="font-medium">Anschrift</p>
                      <p className="text-muted-foreground">Karlsdorfer Straße 56<br />88069 Tettnang</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="w-5 h-5 flex items-center justify-center">
                      <span className="text-primary">📞</span>
                    </div>
                    <div>
                      <p className="font-medium">Telefon</p>
                      <p className="text-muted-foreground">+49 (0) 7542 - 9404843</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="w-5 h-5 flex items-center justify-center">
                      <span className="text-primary">📠</span>
                    </div>
                    <div>
                      <p className="font-medium">Fax</p>
                      <p className="text-muted-foreground">+49 7542 9404850</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="p-8">
              <CardContent className="p-0">
                <h3 className="text-2xl font-semibold mb-6">Rechtliche Angaben</h3>
                <div className="space-y-4 text-sm">
                  <div>
                    <p className="font-medium">Firmenname</p>
                    <p className="text-muted-foreground">Pflasterbau, Liefern & Verlegen GmbH & Co. KG</p>
                  </div>
                  
                  <div>
                    <p className="font-medium">Geschäftsführer</p>
                    <p className="text-muted-foreground">Xhevxhet Ajeti</p>
                  </div>
                  
                  <div>
                    <p className="font-medium">Registergericht</p>
                    <p className="text-muted-foreground">Amtsgericht Ulm</p>
                  </div>
                  
                  <div>
                    <p className="font-medium">Handelsregisternummer</p>
                    <p className="text-muted-foreground">HRA 720520 / HRB 723191</p>
                  </div>
                  
                  <div>
                    <p className="font-medium">Umsatzsteuer-ID</p>
                    <p className="text-muted-foreground">DE282574546</p>
                  </div>
                  
                  <div>
                    <p className="font-medium">Tätigkeitsbereich</p>
                    <p className="text-muted-foreground">Straßenbau (NACE 4211)</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Lernen Sie uns persönlich kennen
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Vereinbaren Sie einen Termin für ein persönliches Gespräch. 
            Wir beraten Sie gerne zu Ihrem Projekt.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" data-testid="about-cta-contact">
                Beratungstermin vereinbaren
              </Button>
            </Link>
            <Button 
              variant="outline" 
              size="lg"
              data-testid="about-cta-phone"
            >
              +49 (0) 7542 - 9404843
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

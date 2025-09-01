import Hero from "@/components/sections/hero";
import ServicesOverview from "@/components/sections/services-overview";
import ProjectsGallery from "@/components/sections/projects-gallery";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Users, Shield, Clock, MapPin } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <ServicesOverview />
      <ProjectsGallery />
      
      {/* About Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-6">Über Pflasterbau Tettnang</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Seit 2007 sind wir Ihr vertrauensvoller Partner für alle Arbeiten rund um 
                Pflasterbau und Natursteinverlegung in Tettnang und der gesamten Bodenseeregion. 
                Mit über 18 Jahren Erfahrung und einem Team von Fachkräften garantieren wir 
                Ihnen höchste Qualität und Zuverlässigkeit.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-6 mb-8">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                    <Users className="text-accent text-xl" />
                  </div>
                  <div>
                    <p className="font-semibold">Erfahrenes Team</p>
                    <p className="text-sm text-muted-foreground">Qualifizierte Fachkräfte</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Shield className="text-primary text-xl" />
                  </div>
                  <div>
                    <p className="font-semibold">Qualitätsgarantie</p>
                    <p className="text-sm text-muted-foreground">Auf alle Arbeiten</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                    <Clock className="text-accent text-xl" />
                  </div>
                  <div>
                    <p className="font-semibold">Pünktliche Umsetzung</p>
                    <p className="text-sm text-muted-foreground">Termintreue Projekte</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <MapPin className="text-primary text-xl" />
                  </div>
                  <div>
                    <p className="font-semibold">Regional verankert</p>
                    <p className="text-sm text-muted-foreground">Bodenseeregion</p>
                  </div>
                </div>
              </div>
              
              <Card className="bg-accent/5 border-l-4 border-accent">
                <CardContent className="p-6">
                  <h4 className="font-semibold text-accent mb-2">Unser Versprechen</h4>
                  <p className="text-muted-foreground">
                    Jedes Projekt wird mit der gleichen Sorgfalt und Leidenschaft umgesetzt, 
                    egal ob kleine Reparatur oder großes Neubauprojekt.
                  </p>
                </CardContent>
              </Card>
            </div>
            
            <div className="space-y-6">
              <img 
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
                alt="German construction workers at work" 
                className="rounded-xl shadow-lg w-full h-auto" 
              />
              
              <div className="grid grid-cols-3 gap-4 text-center">
                <Card>
                  <CardContent className="p-4">
                    <p className="text-3xl font-bold text-accent">500+</p>
                    <p className="text-sm text-muted-foreground">Projekte</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <p className="text-3xl font-bold text-primary">18+</p>
                    <p className="text-sm text-muted-foreground">Jahre</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <p className="text-3xl font-bold text-accent">100%</p>
                    <p className="text-sm text-muted-foreground">Zufriedenheit</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">So arbeiten wir</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Von der ersten Beratung bis zur Fertigstellung - unser bewährter Prozess 
              garantiert Ihnen ein perfektes Ergebnis.
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-primary-foreground">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Beratung</h3>
              <p className="text-muted-foreground">
                Kostenlose Vor-Ort-Beratung und Planung Ihres Projekts
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-accent-foreground">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Angebot</h3>
              <p className="text-muted-foreground">
                Detailliertes und transparentes Kostenvoranschlag
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-primary-foreground">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Umsetzung</h3>
              <p className="text-muted-foreground">
                Professionelle Ausführung durch unser Expertenteam
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-accent-foreground">4</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Übergabe</h3>
              <p className="text-muted-foreground">
                Abnahme und Nachbetreuung für Ihre Zufriedenheit
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Area Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Unser Einzugsgebiet</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Wir sind in der gesamten Bodenseeregion für Sie da. 
              Sprechen Sie uns gerne für Projekte in Ihrer Nähe an.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="text-center p-6">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="text-primary text-2xl" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Tettnang</h3>
                <p className="text-muted-foreground">Unser Hauptstandort</p>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="text-accent text-2xl" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Bodenseekreis</h3>
                <p className="text-muted-foreground">Komplette Region</p>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="text-primary text-2xl" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Umgebung</h3>
                <p className="text-muted-foreground">Nach Absprache</p>
              </CardContent>
            </Card>
          </div>
          
          <div className="text-center">
            <p className="text-lg text-muted-foreground mb-6">
              Fragen Sie uns gerne nach der Erreichbarkeit Ihres Standorts.
            </p>
            <Link href="/contact">
              <Button data-testid="check-coverage-button">
                Erreichbarkeit prüfen
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

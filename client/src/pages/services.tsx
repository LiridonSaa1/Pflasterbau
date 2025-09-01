import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Construction, Mountain, Truck, Check, ArrowRight } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: Construction,
      title: "Pflasterbau",
      description: "Professionelle Verlegung von Pflastersteinen für alle Arten von Flächen",
      longDescription: "Mit modernster Technik und jahrelanger Erfahrung verlegen wir Pflastersteine für Einfahrten, Terrassen, Gehwege und öffentliche Flächen. Dabei verwenden wir ausschließlich hochwertige Materialien und garantieren fachgerechte Ausführung nach den neuesten Standards.",
      features: [
        "Betonstein-Pflaster",
        "Klinker-Pflaster", 
        "Verbundstein-Systeme",
        "Einfahrten und Zufahrten",
        "Terrassen und Balkone",
        "Gehwege und Plätze",
        "Barrierefreie Gestaltung",
        "Entwässerungslösungen"
      ],
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
    },
    {
      icon: Mountain,
      title: "Natursteinarbeiten",
      description: "Exklusive Natursteinverlegung für zeitlose Eleganz",
      longDescription: "Naturstein verleiht jedem Außenbereich eine einzigartige und zeitlose Ausstrahlung. Wir arbeiten mit verschiedenen Natursteinarten wie Granit, Basalt, Sandstein und Kalkstein und erstellen individuelle Lösungen für Ihre Wünsche.",
      features: [
        "Granit-Pflaster",
        "Basalt-Verlegung",
        "Sandstein-Arbeiten",
        "Kalkstein-Flächen",
        "Naturstein-Mauern",
        "Treppen und Stufen",
        "Polygonale Verlegung",
        "Oberflächenbehandlung"
      ],
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
    },
    {
      icon: Truck,
      title: "Lieferung & Service",
      description: "Komplettservice von der Planung bis zur Wartung",
      longDescription: "Wir bieten Ihnen einen Rundum-Service: Von der ersten Beratung über die Materiallieferung bis hin zur fachgerechten Verlegung und späteren Wartung. Alle Leistungen kommen aus einer Hand.",
      features: [
        "Kostenlose Beratung",
        "3D-Planung und Visualisierung",
        "Materiallieferung",
        "Fachgerechte Verlegung",
        "Unterbau-Erstellung",
        "Randstein-Verlegung",
        "Fugensand-Einarbeitung",
        "Wartung und Pflege"
      ],
      image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-gradient text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">
              Unsere Leistungen
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Von der ersten Planung bis zur finalen Umsetzung - wir bieten Ihnen 
              alle Leistungen rund um Pflasterbau und Natursteinarbeiten aus einer Hand.
            </p>
          </div>
        </div>
      </section>

      {/* Services Detail */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isEven = index % 2 === 0;
              
              return (
                <div 
                  key={service.title}
                  className={`grid lg:grid-cols-2 gap-12 items-center ${!isEven ? 'lg:grid-flow-col-dense' : ''}`}
                >
                  <div className={!isEven ? 'lg:col-start-2' : ''}>
                    <div className="flex items-center space-x-4 mb-6">
                      <div className={`w-16 h-16 ${isEven ? 'bg-primary/10' : 'bg-accent/10'} rounded-lg flex items-center justify-center`}>
                        <Icon className={`${isEven ? 'text-primary' : 'text-accent'} text-2xl`} />
                      </div>
                      <h2 className="text-3xl font-bold">{service.title}</h2>
                    </div>
                    
                    <p className="text-lg text-muted-foreground mb-6">
                      {service.longDescription}
                    </p>
                    
                    <div className="grid sm:grid-cols-2 gap-2 mb-8">
                      {service.features.map((feature, featureIndex) => (
                        <div key={feature} className="flex items-center space-x-2">
                          <Check className={`${isEven ? 'text-primary' : 'text-accent'} h-4 w-4 flex-shrink-0`} />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                    
                    <Link href="/contact">
                      <Button 
                        className={isEven ? '' : 'bg-accent hover:bg-accent/90 text-accent-foreground'}
                        data-testid={`service-contact-${index}`}
                      >
                        Kostenlose Beratung anfordern
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                  
                  <div className={!isEven ? 'lg:col-start-1 lg:row-start-1' : ''}>
                    <img 
                      src={service.image}
                      alt={service.title}
                      className="rounded-xl shadow-lg w-full h-auto"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Unser Arbeitsprozess</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Qualität und Zuverlässigkeit durch bewährte Arbeitsabläufe
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Beratung vor Ort",
                description: "Kostenlose Besichtigung und ausführliche Beratung zu Ihrem Projekt"
              },
              {
                step: "02", 
                title: "Planung & Angebot",
                description: "Detaillierte Planung mit 3D-Visualisierung und transparentem Kostenvoranschlag"
              },
              {
                step: "03",
                title: "Materiallieferung",
                description: "Pünktliche Lieferung aller benötigten Materialien in höchster Qualität"
              },
              {
                step: "04",
                title: "Fachgerechte Ausführung",
                description: "Professionelle Verlegung durch unsere erfahrenen Fachkräfte"
              }
            ].map((process, index) => (
              <Card key={process.step} className="text-center p-6">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-xl font-bold">{process.step}</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{process.title}</h3>
                  <p className="text-muted-foreground text-sm">{process.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Bereit für Ihr Projekt?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Lassen Sie uns gemeinsam Ihre Vorstellungen verwirklichen. 
            Kontaktieren Sie uns für eine kostenlose Beratung.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" data-testid="services-cta-contact">
                Kostenlos beraten lassen
              </Button>
            </Link>
            <Button 
              variant="outline" 
              size="lg"
              data-testid="services-cta-phone"
            >
              +49 (0) 7542 - 9404843
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

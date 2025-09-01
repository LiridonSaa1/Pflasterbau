import { Card, CardContent } from "@/components/ui/card";
import { Construction, Mountain, Truck, Check } from "lucide-react";

export default function ServicesOverview() {
  const services = [
    {
      icon: Construction,
      title: "Pflasterbau",
      description: "Professionelle Verlegung von Pflastersteinen für Einfahrten, Terrassen und Gehwege mit höchster Präzision.",
      features: ["Einfahrten", "Terrassen", "Gehwege", "Zufahrten"]
    },
    {
      icon: Mountain,
      title: "Natursteinarbeiten",
      description: "Hochwertige Natursteinverlegung für elegante und langlebige Außenbereiche Ihres Eigentums.",
      features: ["Natursteinpflaster", "Granit & Basalt", "Sandstein", "Mauern"]
    },
    {
      icon: Truck,
      title: "Lieferung & Verlegung",
      description: "Komplettservice von der Materiallieferung bis zur fachgerechten Verlegung - alles aus einer Hand.",
      features: ["Materiallieferung", "Fachgerechte Verlegung", "Komplettsanierung", "Wartung"]
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Unsere Leistungen</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Von der Planung bis zur Fertigstellung - wir bieten Ihnen alle Leistungen rund um 
            Pflasterbau und Natursteinarbeiten aus einer Hand.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card 
                key={service.title}
                className="service-card p-8 shadow-lg hover:shadow-xl transition-all"
                data-testid={`service-card-${index}`}
              >
                <CardContent className="p-0">
                  <div className={`w-16 h-16 ${index % 2 === 0 ? 'bg-primary/10' : 'bg-accent/10'} rounded-lg flex items-center justify-center mb-6`}>
                    <Icon className={`${index % 2 === 0 ? 'text-primary' : 'text-accent'} text-2xl`} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                  <p className="text-muted-foreground mb-6">
                    {service.description}
                  </p>
                  <ul className="space-y-2 text-sm">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center">
                        <Check className="text-accent mr-2 h-4 w-4" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

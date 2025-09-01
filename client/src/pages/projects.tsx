import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", label: "Alle Projekte" },
    { id: "residential", label: "Privatkunden" },
    { id: "commercial", label: "Gewerbekunden" },
    { id: "natural-stone", label: "Naturstein" },
    { id: "paving", label: "Pflasterbau" }
  ];

  const projects = [
    {
      id: 1,
      title: "Villa Einfahrt Tettnang",
      category: "residential",
      type: "Pflasterbau",
      location: "Tettnang",
      year: "2024",
      description: "Moderne Einfahrt mit Betonstein-Pflaster in anthrazit und grau, inklusive Entwässerungsrinne",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      tags: ["Betonstein", "Einfahrt", "Modern"],
      area: "180 m²"
    },
    {
      id: 2,
      title: "Gartenterrasse mit Naturstein",
      category: "residential",
      type: "Naturstein",
      location: "Friedrichshafen",
      year: "2024",
      description: "Exklusive Terrasse aus Sandstein mit integrierter Gartengestaltung und LED-Beleuchtung",
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      tags: ["Sandstein", "Terrasse", "Gartengestaltung"],
      area: "120 m²"
    },
    {
      id: 3,
      title: "Gehweg Altstadt Sanierung",
      category: "commercial",
      type: "Pflasterbau",
      location: "Ravensburg",
      year: "2023",
      description: "Denkmalgerechte Sanierung eines historischen Gehwegs mit traditionellem Natursteinpflaster",
      image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      tags: ["Naturstein", "Sanierung", "Denkmalschutz"],
      area: "300 m²"
    },
    {
      id: 4,
      title: "Firmenparkplatz Überlingen",
      category: "commercial",
      type: "Pflasterbau",
      location: "Überlingen",
      year: "2023",
      description: "Großflächiger Firmenparkplatz mit Ökopflaster für bessere Entwässerung",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      tags: ["Ökopflaster", "Parkplatz", "Gewerbe"],
      area: "1200 m²"
    },
    {
      id: 5,
      title: "Luxus-Einfahrt mit Granit",
      category: "residential",
      type: "Naturstein",
      location: "Konstanz",
      year: "2023",
      description: "Hochwertige Einfahrt aus schwarzem Granit-Pflaster mit Bordsteinen aus hellem Granit",
      image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      tags: ["Granit", "Luxus", "Bordsteine"],
      area: "240 m²"
    },
    {
      id: 6,
      title: "Traditioneller Bauernhof",
      category: "residential",
      type: "Naturstein",
      location: "Markdorf",
      year: "2022",
      description: "Komplette Hofsanierung mit traditionellem Kopfsteinpflaster und Naturstein-Mauern",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      tags: ["Kopfstein", "Tradition", "Hof"],
      area: "450 m²"
    }
  ];

  const filteredProjects = selectedCategory === "all" 
    ? projects 
    : projects.filter(project => 
        project.category === selectedCategory || 
        (selectedCategory === "natural-stone" && project.type === "Naturstein") ||
        (selectedCategory === "paving" && project.type === "Pflasterbau")
      );

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-gradient text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">
              Unsere Projekte
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Über 500 erfolgreich realisierte Projekte sprechen für unsere Qualität und Erfahrung. 
              Überzeugen Sie sich selbst von unserer Arbeit.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-muted/30 sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                onClick={() => setSelectedCategory(category.id)}
                data-testid={`filter-${category.id}`}
              >
                {category.label}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <Card key={project.id} className="group hover:shadow-xl transition-shadow" data-testid={`project-${project.id}`}>
                <div className="aspect-video overflow-hidden rounded-t-lg">
                  <img 
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary">{project.type}</Badge>
                    <span className="text-sm text-muted-foreground">{project.year}</span>
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                    {project.description}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                    <span>📍 {project.location}</span>
                    <span>📐 {project.area}</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-1">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {filteredProjects.length === 0 && (
            <div className="text-center py-16">
              <p className="text-xl text-muted-foreground">
                Keine Projekte in dieser Kategorie gefunden.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Zahlen die überzeugen</h2>
            <p className="text-xl text-muted-foreground">
              Über 18 Jahre Erfahrung in der Bodenseeregion
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: "500+", label: "Projekte realisiert", icon: "🏗️" },
              { number: "18+", label: "Jahre Erfahrung", icon: "📅" },
              { number: "50,000+", label: "m² verlegt", icon: "📐" },
              { number: "100%", label: "Kundenzufriedenheit", icon: "⭐" }
            ].map((stat, index) => (
              <Card key={index} className="text-center p-6">
                <CardContent className="p-0">
                  <div className="text-4xl mb-4">{stat.icon}</div>
                  <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
                  <div className="text-muted-foreground">{stat.label}</div>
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
            Ihr Projekt könnte das nächste sein
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Lassen Sie uns gemeinsam Ihr Traumprojekt verwirklichen. 
            Von der ersten Idee bis zur perfekten Umsetzung.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" data-testid="projects-cta-contact">
                Projekt besprechen
              </Button>
            </Link>
            <Button 
              variant="outline" 
              size="lg"
              data-testid="projects-cta-phone"
            >
              +49 (0) 7542 - 9404843
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

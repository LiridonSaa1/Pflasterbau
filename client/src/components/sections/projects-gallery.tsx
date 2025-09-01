import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function ProjectsGallery() {
  const projects = [
    {
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      title: "Moderne Einfahrt",
      description: "Betonsteinpflaster in Tettnang"
    },
    {
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      title: "Naturstein-Terrasse",
      description: "Sandstein mit Gartengestaltung"
    },
    {
      image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      title: "Gartenweg",
      description: "Natursteinweg mit Bepflanzung"
    },
    {
      image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      title: "Exklusive Einfahrt",
      description: "Granitpflaster mit Bordsteinen"
    },
    {
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      title: "Hof-Sanierung",
      description: "Traditionelles Kopfsteinpflaster"
    },
    {
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      title: "Gewerbeprojekt",
      description: "Parkplatz-Pflasterung"
    }
  ];

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Unsere Projekte</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Überzeugen Sie sich von der Qualität unserer Arbeit. 
            Hier finden Sie eine Auswahl unserer erfolgreich realisierten Projekte.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {projects.map((project, index) => (
            <div 
              key={project.title}
              className="group cursor-pointer"
              data-testid={`project-${index}`}
            >
              <img 
                src={project.image}
                alt={project.title}
                className="rounded-xl shadow-lg w-full h-64 object-cover group-hover:shadow-xl transition-shadow" 
              />
              <div className="mt-4">
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-muted-foreground">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center">
          <Link href="/projects">
            <Button data-testid="view-all-projects-button">
              Alle Projekte ansehen
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
